import { describe, it, expect, vi, beforeEach } from "vitest";
import { renderHook, act } from "@testing-library/react";
import { useMovieFilters } from "../pages/landing/useMovieFilters";

describe("useMovieFilters", () => {
  const defaultOptions = {
    minYearDefault: 1970,
    maxYearDefault: 2024,
    onFiltersChange: vi.fn(),
  };

  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("initializes with default values", () => {
    const { result } = renderHook(() => useMovieFilters(defaultOptions));

    expect(result.current.searchInput).toBe("");
    expect(result.current.search).toBe("");
    expect(result.current.yearRange).toEqual([1970, 2024]);
    expect(result.current.selectedGenres).toEqual([]);
    expect(result.current.minRatingFilter).toBe(0);
  });

  it("updates search input", () => {
    const { result } = renderHook(() => useMovieFilters(defaultOptions));

    act(() => {
      result.current.handleSearchInputChange("Inception");
    });

    expect(result.current.searchInput).toBe("Inception");
  });

  it("applies search and calls onFiltersChange", () => {
    const mockOnChange = vi.fn();
    const { result } = renderHook(() =>
      useMovieFilters({ ...defaultOptions, onFiltersChange: mockOnChange })
    );

    act(() => {
      result.current.handleSearchApply("Inception");
    });

    expect(result.current.search).toBe("Inception");
    expect(mockOnChange).toHaveBeenCalled();
  });

  it("trims search query when applying", () => {
    const { result } = renderHook(() => useMovieFilters(defaultOptions));

    act(() => {
      result.current.handleSearchApply("  Inception  ");
    });

    expect(result.current.search).toBe("Inception");
  });

  it("updates year range and calls onFiltersChange", () => {
    const mockOnChange = vi.fn();
    const { result } = renderHook(() =>
      useMovieFilters({ ...defaultOptions, onFiltersChange: mockOnChange })
    );

    act(() => {
      result.current.handleYearRangeChange([1990, 2020]);
    });

    expect(result.current.yearRange).toEqual([1990, 2020]);
    expect(mockOnChange).toHaveBeenCalled();
  });

  it("clamps year range to min/max defaults", () => {
    const { result } = renderHook(() => useMovieFilters(defaultOptions));

    act(() => {
      result.current.handleYearRangeChange([1950, 2050]);
    });

    expect(result.current.yearRange).toEqual([1970, 2024]);
  });

  it("toggles multiple genres", () => {
    const mockOnChange = vi.fn();
    const { result } = renderHook(() =>
      useMovieFilters({ ...defaultOptions, onFiltersChange: mockOnChange })
    );

    act(() => {
      result.current.handleToggleGenre("Action");
    });

    expect(result.current.selectedGenres).toEqual(["Action"]);

    act(() => {
      result.current.handleToggleGenre("Comedy");
    });

    expect(result.current.selectedGenres).toContain("Comedy");
    expect(result.current.selectedGenres.length).toBe(2);

    act(() => {
      result.current.handleToggleGenre("Action");
    });

    expect(result.current.selectedGenres).toEqual(["Comedy"]);
  });

  it("clears all genres", () => {
    const mockOnChange = vi.fn();
    const { result } = renderHook(() =>
      useMovieFilters({ ...defaultOptions, onFiltersChange: mockOnChange })
    );

    act(() => {
      result.current.handleToggleGenre("Action");
    });

    act(() => {
      result.current.handleToggleGenre("Comedy");
    });

    expect(result.current.selectedGenres).toEqual(["Action", "Comedy"]);

    mockOnChange.mockClear();

    act(() => {
      result.current.handleClearGenres();
    });

    expect(result.current.selectedGenres).toEqual([]);
    expect(mockOnChange).toHaveBeenCalled();
  });

  it("updates rating filter", () => {
    const mockOnChange = vi.fn();
    const { result } = renderHook(() =>
      useMovieFilters({ ...defaultOptions, onFiltersChange: mockOnChange })
    );

    act(() => {
      result.current.handleMinRatingChange(3.5);
    });

    expect(result.current.minRatingFilter).toBe(3.5);
    expect(mockOnChange).toHaveBeenCalled();
  });

  it("clamps rating to 0-5 range", () => {
    const { result } = renderHook(() => useMovieFilters(defaultOptions));

    act(() => {
      result.current.handleMinRatingChange(10);
    });

    expect(result.current.minRatingFilter).toBe(5);

    act(() => {
      result.current.handleMinRatingChange(-2);
    });

    expect(result.current.minRatingFilter).toBe(0);
  });

  it("resets search", () => {
    const mockOnChange = vi.fn();
    const { result } = renderHook(() =>
      useMovieFilters({ ...defaultOptions, onFiltersChange: mockOnChange })
    );

    act(() => {
      result.current.handleSearchApply("Inception");
    });

    expect(result.current.search).toBe("Inception");

    mockOnChange.mockClear();

    act(() => {
      result.current.handleResetSearch();
    });

    expect(result.current.searchInput).toBe("");
    expect(result.current.search).toBe("");
    expect(mockOnChange).toHaveBeenCalled();
  });

  it("resets all filters", () => {
    const mockOnChange = vi.fn();
    const { result } = renderHook(() =>
      useMovieFilters({ ...defaultOptions, onFiltersChange: mockOnChange })
    );

    // Set all filters
    act(() => {
      result.current.handleSearchApply("Inception");
      result.current.handleYearRangeChange([1990, 2020]);
      result.current.handleToggleGenre("Action");
      result.current.handleMinRatingChange(4);
    });

    expect(result.current.search).toBe("Inception");
    expect(result.current.yearRange).toEqual([1990, 2020]);
    expect(result.current.selectedGenres).toEqual(["Action"]);
    expect(result.current.minRatingFilter).toBe(4);

    mockOnChange.mockClear();

    // Reset all
    act(() => {
      result.current.handleResetAll();
    });

    expect(result.current.searchInput).toBe("");
    expect(result.current.search).toBe("");
    expect(result.current.yearRange).toEqual([1970, 2024]);
    expect(result.current.selectedGenres).toEqual([]);
    expect(result.current.minRatingFilter).toBe(0);
    expect(mockOnChange).toHaveBeenCalled();
  });

  it("does not call onFiltersChange when value hasn't changed", () => {
    const mockOnChange = vi.fn();
    const { result } = renderHook(() =>
      useMovieFilters({ ...defaultOptions, onFiltersChange: mockOnChange })
    );

    act(() => {
      result.current.handleYearRangeChange([1970, 2024]); // Same as default
    });

    expect(mockOnChange).not.toHaveBeenCalled();
  });
});
