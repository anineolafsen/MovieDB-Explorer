import { useCallback, useState } from "react";

type UseMovieFiltersOptions = {
  minYearDefault: number;
  maxYearDefault: number;
  onFiltersChange?: () => void;
};

export function useMovieFilters({
  minYearDefault,
  maxYearDefault,
  onFiltersChange,
}: UseMovieFiltersOptions) {
  const [searchInput, setSearchInput] = useState("");
  const [search, setSearch] = useState("");
  const [yearRange, setYearRange] = useState<[number, number]>([
    minYearDefault,
    maxYearDefault,
  ]);
  const [selectedGenres, setSelectedGenres] = useState<string[]>([]);
  const [minRatingFilter, setMinRatingFilter] = useState(0);

  const emitFiltersChange = useCallback(() => {
    onFiltersChange?.();
  }, [onFiltersChange]);

  const handleSearchInputChange = useCallback((value: string) => {
    setSearchInput(value);
  }, []);

  const handleSearchApply = useCallback(
    (value: string) => {
      setSearchInput(value);
      const normalized = value.trim();
      if (normalized !== search) {
        setSearch(normalized);
        emitFiltersChange();
        return;
      }
      emitFiltersChange();
    },
    [emitFiltersChange, search]
  );

  const handleYearRangeChange = useCallback(
    (value: [number, number]) => {
      const [rawA, rawB] = value;
      const nextMin = Math.max(minYearDefault, Math.min(rawA, rawB));
      const nextMax = Math.min(maxYearDefault, Math.max(rawA, rawB));
      const hasChanged = nextMin !== yearRange[0] || nextMax !== yearRange[1];

      if (!hasChanged) {
        return;
      }
      setYearRange([nextMin, nextMax]);
      emitFiltersChange();
    },
    [emitFiltersChange, maxYearDefault, minYearDefault, yearRange]
  );

  const handleToggleGenre = useCallback(
    (genre: string) => {
      const exists = selectedGenres.includes(genre);
      const next = exists
        ? selectedGenres.filter((g) => g !== genre)
        : [...selectedGenres, genre];
      setSelectedGenres(next);
      emitFiltersChange();
    },
    [emitFiltersChange, selectedGenres]
  );

  const handleClearGenres = useCallback(() => {
    if (selectedGenres.length === 0) return;
    setSelectedGenres([]);
    emitFiltersChange();
  }, [emitFiltersChange, selectedGenres.length]);

  const handleMinRatingChange = useCallback(
    (value: number) => {
      const next = Math.max(0, Math.min(5, value));
      if (Math.abs(minRatingFilter - next) < 0.01) return;
      setMinRatingFilter(next);
      emitFiltersChange();
    },
    [emitFiltersChange, minRatingFilter]
  );

  const handleResetSearch = useCallback(() => {
    if (searchInput === "" && search === "") {
      return;
    }
    setSearchInput("");
    if (search !== "") {
      setSearch("");
    }
    emitFiltersChange();
  }, [emitFiltersChange, search, searchInput]);

  const handleResetAll = useCallback(() => {
    setSearchInput("");
    setSearch("");
    setYearRange([minYearDefault, maxYearDefault]);
    setSelectedGenres([]);
    setMinRatingFilter(0);
    emitFiltersChange();
  }, [emitFiltersChange, maxYearDefault, minYearDefault]);

  return {
    searchInput,
    search,
    yearRange,
    selectedGenres,
    minRatingFilter,
    handleSearchInputChange,
    handleSearchApply,
    handleYearRangeChange,
    handleToggleGenre,
    handleClearGenres,
    handleMinRatingChange,
    handleResetSearch,
    handleResetAll,
  };
}
