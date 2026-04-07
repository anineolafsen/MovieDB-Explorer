import { GraphQLError } from "graphql";
import mongoose from "mongoose";
import bcrypt from "bcryptjs";
import Movie from "../models/Movie.js";
import RatingModel from "../models/Rating.js";
import UserModel, { type UserDocument } from "../models/User.js";
import { mappingForSorting } from "./utils/sortingMapping.js";
import { escapeRegExp } from "./utils/regEx.js";
import type { GraphQLContext } from "./context.js";
import { signAuthToken, toAuthUser } from "./utils/auth.js";

// GraphQL resolvers: centralizes validation, auth, DB access, and mapping - 
// so the schema stays aligned with business rules.
type SortField = keyof typeof mappingForSorting;
const PASSWORD_MIN_LENGTH = 6;
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const BCRYPT_ROUNDS = 12;

type Maybe<T> = T | null | undefined;

function toGraphQLUser(user: UserDocument) {
  // Normalize MongoDB document into the shape exposed in the GraphQL schema
  return {
    _id: user._id.toString(),
    username: user.username,
    email: user.email,
    createdAt: user.createdAt.toISOString(),
    updatedAt: user.updatedAt.toISOString(),
  };
}

function buildAuthPayload(user: UserDocument) {
  // Issue a new token and pair it with the sanitized user payload for the client
  const authUser = toAuthUser(user);
  const token = signAuthToken(authUser);
  return {
    token,
    user: toGraphQLUser(user),
  };
}

function resolveUserId(
  provided: Maybe<string>,
  context: GraphQLContext,
  opts?: { required?: boolean }
): string | null {
  // Resolve which user the operation should run as, enforcing that callers cannot impersonate others
  const trimmed = provided?.trim() || null;
  const contextId = context.currentUser?.id ?? null;

  if (trimmed && contextId && trimmed !== contextId) {
    throw new GraphQLError("Cannot act on behalf of another user", {
      extensions: { code: "FORBIDDEN" },
    });
  }

  const resolved = trimmed ?? contextId;
  if (!resolved && opts?.required) {
    throw new GraphQLError("Authentication required", {
      extensions: { code: "UNAUTHENTICATED" },
    });
  }
  return resolved;
}

export const resolvers = {
  Query: {
    // List movies with filtering, sorting, pagination, and optional user-specific rating info
    async getMovies(
      _parent: unknown,
      args: {
        limit?: number;
        skip?: number;
        sortBy?: SortField;
        sortOrder?: "ASC" | "DESC";
        title?: string;
        yearFrom?: number;
        yearTo?: number;
        genres?: string[];
        minRating?: number;
        userId?: string;
      },
      context: GraphQLContext
    ) {
      // Basic input validation upfront so DB is never queried with bad values
      const {
        limit,
        skip,
        sortBy,
        sortOrder,
        title,
        yearFrom,
        yearTo,
        genres,
        minRating,
        userId,
      } = args ?? {};

      if (limit != null && (!Number.isFinite(limit) || limit <= 0)) {
        throw new GraphQLError("The limit must be a positive number", {
          extensions: { code: "BAD_USER_INPUT" },
        });
      }

      if (skip != null && (!Number.isFinite(skip) || skip < 0)) {
        throw new GraphQLError("The skip value must be a non-negative number", {
          extensions: { code: "BAD_USER_INPUT" },
        });
      }

      if (yearFrom != null && !Number.isFinite(yearFrom)) {
        throw new GraphQLError("yearFrom must be a number", {
          extensions: { code: "BAD_USER_INPUT" },
        });
      }

      if (yearTo != null && !Number.isFinite(yearTo)) {
        throw new GraphQLError("yearTo must be a number", {
          extensions: { code: "BAD_USER_INPUT" },
        });
      }

      if (minRating != null && !Number.isFinite(minRating)) {
        throw new GraphQLError("minRating must be a number", {
          extensions: { code: "BAD_USER_INPUT" },
        });
      }

      if (yearFrom != null && yearTo != null && yearFrom > yearTo) {
        throw new GraphQLError("yearFrom cannot be greater than yearTo", {
          extensions: { code: "BAD_USER_INPUT" },
        });
      }

      const andClauses: Record<string, unknown>[] = [];

      const trimmedTitle = title?.trim();
      if (trimmedTitle) {
        const terms = trimmedTitle.split(/\s+/).filter(Boolean);
        for (const term of terms) {
          andClauses.push({
            title: { $regex: new RegExp(escapeRegExp(term), "i") },
          });
        }
      }

      if (yearFrom != null || yearTo != null) {
        const bounds: Record<string, number> = {};
        if (yearFrom != null) bounds.$gte = Math.floor(yearFrom);
        if (yearTo != null) bounds.$lte = Math.floor(yearTo);
        andClauses.push({ year: bounds });
      }

      const genresFilter = Array.isArray(genres)
        ? Array.from(
            new Set(
              genres
                .filter((g): g is string => typeof g === "string")
                .map((g) => g.trim())
                .filter((g) => g.length > 0)
            )
          )
        : [];
      if (genresFilter.length > 0) {
        andClauses.push({ genres: { $all: genresFilter } });
      }

      if (minRating != null && minRating > 0) {
        andClauses.push({ ratingAvg: { $gte: minRating } });
      }

      const filter =
        andClauses.length === 0
          ? {}
          : andClauses.length === 1
          ? andClauses[0]
          : { $and: andClauses };

      const resolvedUserId = resolveUserId(userId, context);

      try {
        const safeLimit = Math.max(1, Math.min(Number(limit ?? 20) || 20, 100));
        const safeSkip = Math.max(0, Number(skip ?? 0) || 0);
        const field = mappingForSorting[sortBy ?? "TITLE"] ?? "title";
        const dir = (sortOrder ?? "ASC") === "DESC" ? -1 : 1;

        const [moviesRaw, totalCount] = await Promise.all([
          Movie.find(filter)
            .collation({ locale: "nb", strength: 1 })
            .sort({ [field]: dir, _id: 1 })
            .skip(safeSkip)
            .limit(safeLimit)
            .lean(),
          Movie.countDocuments(filter),
        ]);
        let movies = moviesRaw as Array<Record<string, any>>;

        if (resolvedUserId && movies.length > 0) {
          const ids = movies.map((m) => m._id);
          // Fetch current user's ratings in bulk to avoid per-movie extra queries
          const ratings = await RatingModel.find({
            userId: resolvedUserId,
            movie: { $in: ids },
          })
            .select({ movie: 1, rating: 1 })
            .lean();
          const ratingByMovie = new Map(
            ratings.map((r) => [r.movie.toString(), r.rating])
          );
          movies = movies.map((m) => ({
            ...m,
            userRating: ratingByMovie.get(m._id.toString()) ?? null,
          }));
        } else {
          movies = movies.map((m) => ({ ...m, userRating: null }));
        }

        return { totalCount, movies };
      } catch (err) {
        console.error("database error in getMovies:", err);
        throw new GraphQLError("Failed to fetch movies", {
          extensions: { code: "INTERNAL_SERVER_ERROR" },
        });
      }
    },

    // Fetch a single movie and include the caller's rating if available
    async getMovie(
      _parent: unknown,
      { id, userId }: { id: string; userId?: string | null },
      context: GraphQLContext
    ) {
      if (!mongoose.isValidObjectId(id)) {
        throw new GraphQLError("Invalid movie ID format", {
          extensions: { code: "BAD_USER_INPUT" },
        });
      }

      const doc = await Movie.findById(id).lean();
      if (!doc) {
        throw new GraphQLError("Movie not found", {
          extensions: { code: "NOT_FOUND", http: { status: 404 } },
        });
      }
      const result: Record<string, any> = { ...doc };
      const resolvedUserId = resolveUserId(userId, context);
      if (resolvedUserId) {
        const ratingDoc = await RatingModel.findOne({ userId: resolvedUserId, movie: id })
          .select({ rating: 1 })
          .lean();
        result.userRating = ratingDoc?.rating ?? null;
      } else {
        result.userRating = null;
      }
      return result;
    },

    // Return the distinct genre values sorted alphabetically
    async getMovieGenres() {
      const values = await Movie.distinct("genres");
      const trimmed = (values as unknown[])
        .filter((g): g is string => typeof g === "string")
        .map((g) => g.trim())
        .filter((g) => g.length > 0);
      return Array.from(new Set(trimmed)).sort((a, b) => a.localeCompare(b));
    },

    // Basic autocomplete-style search on movie titles
    async searchMovies(
      _parent: unknown,
      {
        searchString,
        limit,
        skip,
        sortBy,
        sortOrder,
      }: {
        searchString: string;
        limit?: number;
        skip?: number;
        sortBy?: SortField;
        sortOrder?: "ASC" | "DESC";
      }
    ) {
      const q = (searchString ?? "").trim();
      if (!q) return [];
      const rx = new RegExp("^" + escapeRegExp(q), "i");
      const safeLimit = Math.max(1, Math.min(Math.floor(Number(limit) || 20), 100));
      const safeSkip = Math.max(0, Math.floor(Number(skip) || 0));

      try {
        let query = Movie.find({ title: rx });

        if (sortBy) {
          const field = mappingForSorting[sortBy] ?? "title";
          const dir = sortOrder === "DESC" ? -1 : 1;
          query =
            field === "title"
              ? query.collation({ locale: "nb", strength: 1 }).sort({ title: dir })
              : query.sort({ [field]: dir });
        } else {
          query = query.collation({ locale: "nb", strength: 1 }).sort({ title: 1 });
        }

        return await query.skip(safeSkip).limit(safeLimit).lean();
      } catch (err) {
        console.error("Database error in searchMovies:", err);
        throw new GraphQLError("Failed to search movies", {
          extensions: { code: "INTERNAL_SERVER_ERROR" },
        });
      }
    },

    // Return the currently authenticated user profile, or null if not logged in
    async me(
      _parent: unknown,
      _args: unknown,
      context: GraphQLContext
    ) {
      const userId = context.currentUser?.id;
      if (!userId) {
        return null;
      }
      const user = await UserModel.findById(userId);
      if (!user) {
        return null;
      }
      return toGraphQLUser(user);
    },
  },

  Mutation: {
    // Create a movie document with minimal validation; intended for admin/testing use
    async createMovie(_: unknown, args: { movieInput: any }) {
      const input = args.movieInput;
      if (!input.title || !input.year) {
        throw new GraphQLError("Title and year are required", {
          extensions: { code: "BAD_USER_INPUT" },
        });
      }

      try {
        const doc = await Movie.create(args.movieInput);
        return doc.toObject();
      } catch (err) {
        throw new GraphQLError("Failed to create movie", {
          extensions: { code: "INTERNAL_SERVER_ERROR" },
        });
      }
    },

    // Update a movie by id; fails if id is invalid or movie does not exist
    async updateMovie(_: unknown, args: { id: string; movieInput: any }) {
      if (!mongoose.isValidObjectId(args.id)) {
        throw new GraphQLError("Invalid movie ID", {
          extensions: { code: "BAD_USER_INPUT" },
        });
      }

      const updated = await Movie.findByIdAndUpdate(args.id, args.movieInput, {
        new: true,
        runValidators: true,
      }).lean();

      if (!updated) {
        throw new GraphQLError("Movie not found", {
          extensions: { code: "NOT_FOUND" },
        });
      }

      return updated;
    },

    // Delete a movie by id; returns true when the document is removed
    async deleteMovie(_: unknown, args: { id: string }) {
    if (!mongoose.isValidObjectId(args.id)) {
      throw new GraphQLError("Invalid movie ID", {
        extensions: { code: "BAD_USER_INPUT" },
      });
    }

      const res = await Movie.findByIdAndDelete(args.id);
      if (!res) {
        throw new GraphQLError("Movie not found", {
          extensions: { code: "NOT_FOUND" },
        });
      }

    return true;
  },

    // Create or update the caller's rating for a movie and recompute aggregates
    async rateMovie(
      _parent: unknown,
      { userId, movieId, rating }: { userId?: string | null; movieId: string; rating: number },
      context: GraphQLContext
    ) {
      const resolvedUserId =
        resolveUserId(userId, context, { required: true })!;

      if (!mongoose.isValidObjectId(movieId)) {
        throw new GraphQLError("Invalid movie ID format", {
          extensions: { code: "BAD_USER_INPUT" },
        });
      }

      if (!Number.isFinite(rating)) {
        throw new GraphQLError("rating must be a number", {
          extensions: { code: "BAD_USER_INPUT" },
        });
      }

      const normalizedRating = Math.max(0, Math.min(5, Number(rating)));

      const movie = await Movie.findById(movieId);
      if (!movie) {
        throw new GraphQLError("Movie not found", {
          extensions: { code: "NOT_FOUND" },
        });
      }

      let ratingSum = movie.ratingSum ?? 0;
      let ratingCount = movie.ratingCount ?? 0;

      // Upsert the user's rating, then recompute aggregate average
      const existing = await RatingModel.findOne({ userId: resolvedUserId, movie: movieId });
      if (existing) {
        ratingSum = ratingSum - existing.rating + normalizedRating;
        existing.rating = normalizedRating;
        await existing.save();
      } else {
        ratingSum += normalizedRating;
        ratingCount += 1;
        await RatingModel.create({
          userId: resolvedUserId!,
          movie: movieId,
          rating: normalizedRating,
        });
      }

      movie.ratingSum = ratingSum;
      movie.ratingCount = ratingCount;
      const average = ratingCount > 0 ? ratingSum / ratingCount : 0;
      movie.ratingAvg = Math.max(0, Math.min(5, average));
      await movie.save();

      const updated = await Movie.findById(movieId).lean();
      if (!updated) {
        throw new GraphQLError("Movie not found after update", {
          extensions: { code: "NOT_FOUND" },
        });
      }

      return { ...updated, userRating: normalizedRating };
    },

    // Register a new user account with unique username/email and hashed password
    async registerUser(
      _parent: unknown,
      {
        input,
      }: {
        input: { username: string; email: string; password: string };
      }
    ) {
      const username = input?.username?.trim() ?? "";
      const email = input?.email?.trim() ?? "";
      const password = input?.password ?? "";

      if (!username) {
        throw new GraphQLError("Username is required", {
          extensions: { code: "BAD_USER_INPUT" },
        });
      }

      if (!email || !EMAIL_REGEX.test(email)) {
        throw new GraphQLError("A valid email is required", {
          extensions: { code: "BAD_USER_INPUT" },
        });
      }

      if (password.length < PASSWORD_MIN_LENGTH) {
        throw new GraphQLError(
          `Password must be at least ${PASSWORD_MIN_LENGTH} characters`,
          { extensions: { code: "BAD_USER_INPUT" } }
        );
      }

      const usernameLower = username.toLowerCase();
      const emailLower = email.toLowerCase();

      const existing = await UserModel.findOne({
        $or: [{ usernameLower }, { emailLower }],
      });

      if (existing) {
        const conflicts = [];
        if (existing.usernameLower === usernameLower) {
          conflicts.push("username");
        }
        if (existing.emailLower === emailLower) {
          conflicts.push("email");
        }
        throw new GraphQLError(
          `An account with that ${conflicts.join(" and ")} already exists`,
          { extensions: { code: "BAD_USER_INPUT" } }
        );
      }

      const passwordHash = await bcrypt.hash(password, BCRYPT_ROUNDS);

      const user = await UserModel.create({
        username,
        usernameLower,
        email,
        emailLower,
        passwordHash,
      });

      return buildAuthPayload(user);
    },

    // Verify credentials and issue an auth token
    async login(
      _parent: unknown,
      {
        usernameOrEmail,
        password,
      }: { usernameOrEmail: string; password: string }
    ) {
      const identifier = usernameOrEmail?.trim() ?? "";
      if (!identifier) {
        throw new GraphQLError("Username or email is required", {
          extensions: { code: "BAD_USER_INPUT" },
        });
      }

      if (!password) {
        throw new GraphQLError("Password is required", {
          extensions: { code: "BAD_USER_INPUT" },
        });
      }

      const normalized = identifier.toLowerCase();
      const user = await UserModel.findOne({
        $or: [{ usernameLower: normalized }, { emailLower: normalized }],
      });

      if (!user) {
        throw new GraphQLError("Invalid credentials", {
          extensions: { code: "UNAUTHENTICATED" },
        });
      }

      const isMatch = await bcrypt.compare(password, user.passwordHash);
      if (!isMatch) {
        throw new GraphQLError("Invalid credentials", {
          extensions: { code: "UNAUTHENTICATED" },
        });
      }

      return buildAuthPayload(user);
    },
  },
};
