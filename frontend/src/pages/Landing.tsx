import { useState, useEffect, useCallback, useRef } from "react";
import { useLocation } from "react-router-dom";
import MovieGrid from "../components/MovieGrid";
import MovieFilterPanel from "../components/MovieFilterPanel";
import {
  useTheme,
  useMediaQuery,
  CircularProgress,
  Box,
  Typography,
  Button,
} from "@mui/material";
import ArrowBackIosNewIcon from "@mui/icons-material/ArrowBackIosNew";
import FilterListIcon from "@mui/icons-material/FilterList";
import { FilterDrawer } from "./landing/FilterDrawer";
import { FilterSidebar } from "./landing/FilterSidebar";
import { useMovieFilters } from "./landing/useMovieFilters";
import { useGenres, useMoviesData } from "./landing/useMoviesData";
import { LandingContext } from "../lib/landingContext";
import { getCurrentUser } from "../lib/auth";

export default function Landing() {
  const location = useLocation();
  const initialPage = (() => {
    const statePage = (location.state as { page?: number } | null)?.page;
    return typeof statePage === "number" && statePage > 0 ? statePage : 1;
  })();

  const [page, setPage] = useState(initialPage);
  const [filterDrawerOpen, setFilterDrawerOpen] = useState(false);
  const authUser = getCurrentUser();
  const userId = authUser?.id;
  const minYearDefault = 1970;
  const maxYearDefault = new Date().getFullYear();

  const resetPageToFirst = useCallback(() => {
    setPage((prev) => (prev === 1 ? prev : 1));
  }, []);

  const {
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
  } = useMovieFilters({
    minYearDefault,
    maxYearDefault,
    onFiltersChange: resetPageToFirst,
  });

  const handleLogoClick = useCallback(() => {
    handleResetAll();
    setPage(1);
  }, [handleResetAll]);

  const { allGenres } = useGenres();

  const theme = useTheme();
  const smUp = useMediaQuery(theme.breakpoints.up("sm"), { noSsr: true });
  const mdUp = useMediaQuery(theme.breakpoints.up("md"), { noSsr: true });
  const lgUp = useMediaQuery(theme.breakpoints.up("lg"), { noSsr: true });
  const xlUp = useMediaQuery(theme.breakpoints.up("xl"), { noSsr: true });

  // Show filter panel on left side for large screens
  const showSideFilter = lgUp;

  const columnsByBreakpoint = { xs: 1, sm: 2, md: 3, lg: 4, xl: 4 } as const;

  // Determine active column count for current viewport
  const cols = xlUp
    ? columnsByBreakpoint.xl
    : lgUp
      ? columnsByBreakpoint.lg
      : mdUp
        ? columnsByBreakpoint.md
        : smUp
          ? columnsByBreakpoint.sm
          : columnsByBreakpoint.xs;

  const rows = 5; // eksisterende prop
  const perPage = rows * cols;

  const { movies, totalPages, loading, error } = useMoviesData({
    page,
    perPage,
    search,
    yearRange,
    selectedGenres,
    minRatingFilter,
    userId,
  });

  // When perPage changes due to viewport, jump to page 1 (skip first mount to preserve shared state)
  const prevPerPageRef = useRef<number | null>(null);
  useEffect(() => {
    const prev = prevPerPageRef.current;
    if (prev !== null && prev !== perPage) {
      resetPageToFirst();
    }
    prevPerPageRef.current = perPage;
  }, [perPage, resetPageToFirst]);

  useEffect(() => {
    if (!loading && page > totalPages) {
      setPage(totalPages);
    }
  }, [loading, page, totalPages]);

  // Scroll to top when page changes
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [page]);

  // Restore scroll position when returning from movie details (stored in sessionStorage by MovieCard)
  const scrollRestoredRef = useRef(false);
  useEffect(() => {
    if (scrollRestoredRef.current) return;
    if (loading) return;
    const raw = sessionStorage.getItem("landingReturn");
    if (!raw) return;

    let parsed: { scrollY?: number | null } | null = null;
    try {
      parsed = JSON.parse(raw);
    } catch (_err) {
      parsed = null;
    }

    const scrollY =
      parsed && typeof parsed.scrollY === "number" && parsed.scrollY >= 0
        ? parsed.scrollY
        : null;

    sessionStorage.removeItem("landingReturn");

    if (scrollY !== null) {
      scrollRestoredRef.current = true;
      requestAnimationFrame(() => {
        window.scrollTo({ top: scrollY, behavior: "auto" });
      });
    }
  }, [loading]);

  const showGrid = movies.length > 0;
  const isInitialLoad = loading && movies.length === 0;
  const showAllMoviesButton = search.trim().length > 0;

  const filterPanel = (
    <MovieFilterPanel
      minYear={minYearDefault}
      maxYear={maxYearDefault}
      genres={allGenres}
      yearRange={yearRange}
      selectedGenres={selectedGenres}
      minRatingValue={minRatingFilter}
      searchValue={searchInput}
      appliedSearch={search}
      onSearchInputChange={handleSearchInputChange}
      onSearchApply={handleSearchApply}
      onYearRangeChange={handleYearRangeChange}
      onToggleGenre={handleToggleGenre}
      onClearGenres={handleClearGenres}
      onMinRatingChange={handleMinRatingChange}
      isSearchPending={loading}
      showBoxes={!showSideFilter}
    />
  );

  return (
    <LandingContext.Provider value={{ onLogoClick: handleLogoClick }}>
      {/* Filter drawer for small/medium screens, doesn't close on backdrop click */}
      {!showSideFilter && (
        <FilterDrawer
          open={filterDrawerOpen}
          onClose={() => setFilterDrawerOpen(false)}
        >
          {filterPanel}
        </FilterDrawer>
      )}

      {/* Main layout container, prevents horizontal scroll */}
      <Box sx={{ display: "flex", minHeight: "100vh", overflow: "hidden" }}>
        {/* Desktop sidebar, fixed at 25% width, positioned below header */}
        {showSideFilter && <FilterSidebar>{filterPanel}</FilterSidebar>}

        {/* Main content, left margin matches sidebar width */}
        <Box
          sx={{
            flex: 1,
            minWidth: 0,
            mt: 2,
            mx: 2,
            ml: showSideFilter ? "calc(25% + 16px)" : 2,
            overflowX: "hidden",
          }}
        >
          {/* Show filters button for small/medium screens */}
          {!showSideFilter && (
            <Box sx={{ mb: 2 }}>
              <Button
                variant="outlined"
                startIcon={<FilterListIcon />}
                onClick={() => setFilterDrawerOpen(true)}
                sx={{ borderRadius: 2 }}
              >
                Show Filters
              </Button>
            </Box>
          )}

          {showAllMoviesButton && (
            <Box sx={{ mb: 2 }}>
              <Button
                variant="text"
                size="small"
                startIcon={<ArrowBackIosNewIcon />}
                onClick={handleResetSearch}
                sx={{ color: "primary.light" }}
              >
                All movies
              </Button>
            </Box>
          )}
          {error && (
            <Box sx={{ mb: 2 }}>
              <Typography color="error">{error}</Typography>
            </Box>
          )}
          <Box
            sx={{
              position: "relative",
              minHeight: isInitialLoad ? 320 : undefined,
            }}
          >
            {showGrid && (
              <MovieGrid
                movies={movies}
                rows={rows}
                gap={2}
                page={page}
                onPageChange={setPage}
                columnsByBreakpoint={{ xs: 1, sm: 2, md: 3, lg: 4, xl: 4 }}
                totalPages={totalPages}
              />
            )}
            {loading && (
              <Box
                sx={{
                  position: "absolute",
                  inset: 0,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  bgcolor:
                    movies.length > 0 ? "rgba(255,255,255,0.6)" : "transparent",
                  zIndex: 1,
                }}
              >
                <CircularProgress />
              </Box>
            )}
            {!loading && movies.length === 0 && !error && (
              <Typography variant="body2" sx={{ opacity: 0.7, mt: 2 }}>
                No movies matched the current filters.
              </Typography>
            )}
          </Box>
        </Box>
      </Box>
    </LandingContext.Provider>
  );
}
