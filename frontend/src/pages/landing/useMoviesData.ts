import { useMemo } from "react";
import { useQuery } from "@apollo/client";
import type { Movie as MovieType } from "../../types/movie";
import {
  GET_MOVIES,
  GET_MOVIE_GENRES,
  mapMovieList,
  normalizeMovieListParams,
  type GetMoviesQuery,
  type MovieListVariables,
  type MovieListFilters,
} from "../../api/movies";

type UseMoviesDataArgs = {
  page: number;
  perPage: number;
  search: string;
  yearRange: [number, number];
  selectedGenres: string[];
  minRatingFilter: number;
  userId?: string | null;
};

type MoviesDataResult = {
  movies: MovieType[];
  totalPages: number;
  loading: boolean;
  error: string | null;
};

export function useMoviesData({
  page,
  perPage,
  search,
  yearRange,
  selectedGenres,
  minRatingFilter,
  userId,
}: UseMoviesDataArgs): MoviesDataResult {
  const [minYear, maxYear] = yearRange;

  const { perPage: normalizedPerPage, variables } = useMemo(
    () =>
      normalizeMovieListParams({
        page,
        perPage,
        sortBy: "TITLE",
        sortOrder: "ASC",
        search,
        minYear,
        maxYear,
        genres: selectedGenres,
        minRating: minRatingFilter,
        userId: userId ?? undefined,
      } satisfies MovieListFilters),
    [
      page,
      perPage,
      search,
      minYear,
      maxYear,
      selectedGenres,
      minRatingFilter,
      userId,
    ]
  );

  const { data, loading, error } = useQuery<
    GetMoviesQuery,
    MovieListVariables
  >(GET_MOVIES, {
    variables,
    notifyOnNetworkStatusChange: true,
    returnPartialData: true,
  });

  const movies = useMemo(() => mapMovieList(data) as MovieType[], [data]);
  const totalPages = useMemo(() => {
    const totalCount = data?.getMovies?.totalCount ?? 0;
    return Math.max(1, Math.ceil(totalCount / normalizedPerPage));
  }, [data?.getMovies?.totalCount, normalizedPerPage]);

  return {
    movies,
    totalPages,
    loading,
    error: error?.message ?? null,
  };
}

type GenresResult = {
  allGenres: string[];
};

export function useGenres(): GenresResult {
  const { data } = useQuery<{ getMovieGenres: Array<string | null> }>(
    GET_MOVIE_GENRES,
    {
      fetchPolicy: "cache-first",
    }
  );

  const allGenres = useMemo(
    () =>
      (data?.getMovieGenres ?? []).filter(
        (genre): genre is string =>
          typeof genre === "string" && genre.trim().length > 0
      ),
    [data?.getMovieGenres]
  );

  return { allGenres };
}
