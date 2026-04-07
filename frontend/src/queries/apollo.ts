import {
  ApolloClient,
  HttpLink,
  InMemoryCache,
  from,
  type FieldPolicy,
  type FieldReadFunction,
  type NormalizedCacheObject,
} from "@apollo/client";
import { onError } from "@apollo/client/link/error";
import { setContext } from "@apollo/client/link/context";
import { getAuthToken } from "../lib/authStore";
import type { GqlMovie } from "../api/movies";

type MoviesCacheEntry = {
  totalCount?: number;
  movies?: Array<GqlMovie | null | undefined>;
};

const getMoviesPolicy: FieldPolicy<MoviesCacheEntry> & {
  read: FieldReadFunction<MoviesCacheEntry | undefined>;
} = {
  keyArgs: [
    "sortBy",
    "sortOrder",
    "title",
    "yearFrom",
    "yearTo",
    "genres",
    "minRating",
    "userId",
  ],
  merge(existing, incoming, { args }): MoviesCacheEntry {
    const offset = typeof args?.skip === "number" ? args.skip : 0;
    const merged: Array<GqlMovie | null | undefined> = existing?.movies
      ? [...existing.movies]
      : [];

    (incoming?.movies ?? []).forEach((movie, index) => {
      merged[offset + index] = movie;
    });

    return {
      totalCount: incoming?.totalCount ?? existing?.totalCount ?? merged.length,
      movies: merged,
    };
  },
  read(existing, { args }) {
    if (!existing) return undefined;

    const offset = typeof args?.skip === "number" ? args.skip : 0;
    const limit = typeof args?.limit === "number" ? args.limit : undefined;
    const movies = existing.movies ?? [];

    if (movies.length === 0) return undefined;

    const end = limit ? offset + limit : undefined;
    const slice = movies.slice(offset, end);
    const hasData = slice.some((m) => m !== undefined && m !== null);
    if (!hasData) return undefined;

    const totalCount = existing.totalCount ?? movies.length;
    return {
      totalCount,
      movies: slice,
    };
  },
};

const apiUrl = import.meta.env.VITE_API_URL;

if (!apiUrl) {
  throw new Error(
    "VITE_API_URL is not set. Add it to frontend/.env and restart the dev server."
  );
}

const authLink = setContext((_, { headers }) => {
  const token = getAuthToken();
  return {
    headers: {
      ...headers,
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
  };
});

const errorLink = onError(({ graphQLErrors, networkError }) => {
  if (graphQLErrors?.length) {
    graphQLErrors.forEach(({ message }) => {
      console.warn(`[GraphQL error]: ${message}`);
    });
  }
  if (networkError) {
    console.warn(`[Network error]: ${networkError}`);
  }
});

const httpLink = new HttpLink({ uri: apiUrl });

export const cache = new InMemoryCache({
  typePolicies: {
    Query: {
      fields: {
        getMovies: getMoviesPolicy,
        getMovieGenres: {
          keyArgs: false,
          merge(_existing, incoming) {
            return incoming ?? [];
          },
        },
        getMovie: {
          keyArgs: ["id", "userId"],
        },
      },
    },
    Movie: {
      keyFields: ["_id"],
    },
    User: {
      keyFields: ["_id"],
    },
  },
});

export const apolloClient: ApolloClient<NormalizedCacheObject> = new ApolloClient({
  link: from([errorLink, authLink, httpLink]),
  cache,
  assumeImmutableResults: true,
  queryDeduplication: true,
  defaultOptions: {
    watchQuery: {
      fetchPolicy: "cache-first",
      nextFetchPolicy: "cache-first",
      errorPolicy: "all",
    },
    query: {
      fetchPolicy: "cache-first",
      errorPolicy: "all",
    },
    mutate: {
      errorPolicy: "all",
    },
  },
});
