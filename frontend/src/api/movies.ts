import { gql, type TypedDocumentNode } from "@apollo/client";
import type { Movie as UIMovie } from "../types/movie";

// Defines the expected response from backend (therefore uses "_id")
// and exports helpers used by multiple queries.
export type GqlMovie = {
  _id: string | number;
  title: string;
  year: number;
  ratingAvg: number;
  imgCover?: string | null;
  genres?: string[] | null;
  description?: string | null;
  userRating?: number | null;
};

export type MovieListVariables = {
  limit?: number;
  skip?: number;
  sortBy?: "TITLE" | "YEAR" | "RATING_AVG";
  sortOrder?: "ASC" | "DESC";
  title?: string;
  yearFrom?: number;
  yearTo?: number;
  genres?: string[];
  minRating?: number;
  userId?: string;
};

export type MovieListFilters = {
  page?: number;
  perPage?: number;
  sortBy?: "TITLE" | "YEAR" | "RATING_AVG";
  sortOrder?: "ASC" | "DESC";
  search?: string;
  minYear?: number;
  maxYear?: number;
  genres?: string[];
  minRating?: number;
  userId?: string | null;
};

export type GetMoviesQuery = {
  getMovies: {
    totalCount: number;
    movies: GqlMovie[];
  };
};

export type GetMovieQuery = {
  getMovie: GqlMovie;
};

export type RateMovieMutation = {
  rateMovie: GqlMovie;
};

export const MOVIE_FIELDS = gql`
  fragment MovieFields on Movie {
    _id
    title
    year
    ratingAvg
    imgCover
    genres
    description
    userRating
  }
`;

export const GET_MOVIES: TypedDocumentNode<GetMoviesQuery, MovieListVariables> =
  gql`
    query GetMovies(
      $limit: Int
      $skip: Int
      $sortBy: MovieSortField
      $sortOrder: SortOrder
      $title: String
      $yearFrom: Int
      $yearTo: Int
      $genres: [String!]
      $minRating: Float
      $userId: String
    ) {
      getMovies(
        limit: $limit
        skip: $skip
        sortBy: $sortBy
        sortOrder: $sortOrder
        title: $title
        yearFrom: $yearFrom
        yearTo: $yearTo
        genres: $genres
        minRating: $minRating
        userId: $userId
      ) {
        totalCount
        movies {
          ...MovieFields
        }
      }
    }
    ${MOVIE_FIELDS}
  `;

export const GET_MOVIE: TypedDocumentNode<
  GetMovieQuery,
  { id: string; userId?: string | null }
> = gql`
  query GetMovie($id: ID!, $userId: String) {
    getMovie(id: $id, userId: $userId) {
      ...MovieFields
    }
  }
  ${MOVIE_FIELDS}
`;

export const GET_MOVIE_GENRES = gql`
  query GetMovieGenres {
    getMovieGenres
  }
`;

export const RATE_MOVIE: TypedDocumentNode<
  RateMovieMutation,
  { movieId: string; rating: number }
> = gql`
  mutation RateMovie($movieId: ID!, $rating: Float!) {
    rateMovie(movieId: $movieId, rating: $rating) {
      ...MovieFields
    }
  }
  ${MOVIE_FIELDS}
`;

// Maps a GqlMovie from backend to UIMovie compatible with use in frontend
export function toUIMovie(m: GqlMovie): UIMovie {
  return {
    id: m._id, // maps "_id" from server to "id" for UI
    title: m.title,
    year: m.year,
    ratingAvg:
      typeof m.ratingAvg === "number"
        ? Math.max(0, Math.min(5, m.ratingAvg))
        : 0,
    imgCover: m.imgCover ?? undefined,
    genres: m.genres ?? undefined,
    description: m.description ?? undefined,
    userRating: typeof m.userRating === "number" ? m.userRating : undefined,
  };
}

export function mapMovieList(data?: GetMoviesQuery): UIMovie[] {
  const movies = data?.getMovies?.movies ?? [];
  return movies
    .filter((movie): movie is GqlMovie => Boolean(movie))
    .map(toUIMovie);
}

export function normalizeMovieListParams(
  opts?: MovieListFilters
): { page: number; perPage: number; variables: MovieListVariables } {
  const {
    page = 1,
    perPage = 20,
    sortBy = "TITLE",
    sortOrder = "ASC",
    search,
    minYear,
    maxYear,
    genres,
    minRating,
    userId,
  } = opts ?? {};

  const safePage = Math.max(1, Math.floor(page));
  const safePerPage = Math.max(1, Math.floor(perPage));
  const skip = (safePage - 1) * safePerPage;

  const trimmedSearch = search?.trim();
  const title = trimmedSearch && trimmedSearch.length > 0 ? trimmedSearch : undefined;

  const normalizedUserId =
    typeof userId === "string" && userId.trim().length > 0
      ? userId.trim()
      : undefined;

  return {
    page: safePage,
    perPage: safePerPage,
    variables: {
      limit: safePerPage,
      skip,
      sortBy,
      sortOrder,
      title,
      yearFrom: typeof minYear === "number" ? Math.floor(minYear) : undefined,
      yearTo: typeof maxYear === "number" ? Math.floor(maxYear) : undefined,
      genres: genres?.length ? genres : undefined,
      minRating: typeof minRating === "number" ? minRating : undefined,
      userId: normalizedUserId,
    },
  };
}
