import { alpha, lighten, useTheme } from "@mui/material/styles";
import { Box, Paper, Stack, Typography, Button } from "@mui/material";
import FilterListIcon from "@mui/icons-material/FilterList";
import ClearIcon from "@mui/icons-material/Clear";
import SearchFilter from "./SearchFilter";
import YearRangeFilter from "./YearRangeFilter";
import GenreFilter from "./GenreFilter";
import RatingFilter from "./RatingFilter";

// Main filter panel that combines all filter components
type Props = {
  genres?: string[];
  minYear?: number;
  maxYear?: number;
  width?: number | string;
  searchValue?: string;
  appliedSearch?: string;
  onSearchInputChange?: (query: string) => void;
  onSearchApply?: (query: string) => void;
  onYearRangeChange?: (range: [number, number]) => void;
  isSearchPending?: boolean;
  yearRange?: [number, number];
  selectedGenres?: string[];
  onToggleGenre?: (genre: string) => void;
  onClearGenres?: () => void;
  minRatingValue?: number;
  onMinRatingChange?: (rating: number) => void;
  showBoxes?: boolean;
};

export default function MovieFilterPanel({
  genres = [],
  minYear = 1970,
  maxYear = new Date().getFullYear(),
  width = 280,
  searchValue = "",
  appliedSearch = "",
  onSearchInputChange,
  onSearchApply,
  onYearRangeChange,
  isSearchPending = false,
  yearRange = [minYear, maxYear],
  selectedGenres = [],
  onToggleGenre,
  onClearGenres,
  minRatingValue = 0,
  onMinRatingChange,
  showBoxes = true,
}: Props) {
  const theme = useTheme();
  const filterPanel = theme.palette.filterPanel;
  const accent = theme.palette.primary.main;
  const accentSoft = lighten(
    accent,
    theme.palette.mode === "dark" ? 0.2 : 0.05
  );
  const sliderThumbShadow = `0 0 0 6px ${alpha(accent, theme.palette.mode === "dark" ? 0.15 : 0.2)}`;
  const inputBackground = alpha(
    filterPanel.textPrimary,
    theme.palette.mode === "dark" ? 0.16 : 0.08
  );
  const inputBorder = alpha(
    filterPanel.textPrimary,
    theme.palette.mode === "dark" ? 0.28 : 0.2
  );
  const inputBorderHover = alpha(
    filterPanel.textPrimary,
    theme.palette.mode === "dark" ? 0.38 : 0.3
  );
  const placeholderColor = alpha(filterPanel.textPrimary, 0.7);

  // Check if any filters are active
  const hasActiveFilters =
    yearRange[0] !== minYear ||
    yearRange[1] !== maxYear ||
    selectedGenres.length > 0 ||
    minRatingValue > 0 ||
    appliedSearch.trim().length > 0;

  const clearAll = () => {
    onYearRangeChange?.([minYear, maxYear]);
    onClearGenres?.();
    onMinRatingChange?.(0);
    onSearchInputChange?.("");
    onSearchApply?.("");
  };

  const searchSection = (
    <SearchFilter
      searchValue={searchValue}
      appliedSearch={appliedSearch}
      isSearchPending={isSearchPending}
      accent={accent}
      inputBackground={inputBackground}
      inputBorder={inputBorder}
      inputBorderHover={inputBorderHover}
      placeholderColor={placeholderColor}
      onSearchInputChange={onSearchInputChange || (() => {})}
      onSearchApply={onSearchApply || (() => {})}
    />
  );

  const filterSection = (
    <>
      <Stack
        direction="row"
        alignItems="center"
        justifyContent="space-between"
        sx={{ mb: 3 }}
      >
        <Stack direction="row" alignItems="center" spacing={1}>
          <FilterListIcon sx={{ color: accent }} />
          <Typography variant="h6">Filter</Typography>
        </Stack>
        {/* Show "Clear all" only when filters are active */}
        {hasActiveFilters && (
          <Button
            onClick={clearAll}
            variant="text"
            size="small"
            startIcon={<ClearIcon />}
            sx={{
              px: 0,
              minWidth: 0,
              color: accent,
              "& .MuiButton-startIcon": { mr: 1 },
            }}
          >
            Clear all
          </Button>
        )}
      </Stack>

      {/* Filter accordions, expanded on mobile, collapsed on desktop */}
      <Box
        sx={{
          "& .MuiAccordion-root": {
            bgcolor: filterPanel.accordionBackground,
            color: filterPanel.textPrimary,
            borderRadius: 2,
            mb: 1.25,
            overflow: "hidden",
            "&::before": { display: "none" },
          },
          "& .MuiAccordionSummary-root": {
            minHeight: 45,
            px: 2,
          },
          "& .MuiAccordionDetails-root": {
            px: 2,
            pb: 2.5,
          },
        }}
      >
        <YearRangeFilter
          minYear={minYear}
          maxYear={maxYear}
          yearRange={yearRange}
          accent={accent}
          accentSoft={accentSoft}
          sliderThumbShadow={sliderThumbShadow}
          textPrimary={filterPanel.textPrimary}
          mode={theme.palette.mode}
          defaultExpanded={showBoxes}
          onYearRangeChange={onYearRangeChange || (() => {})}
        />

        <GenreFilter
          genres={genres}
          selectedGenres={selectedGenres}
          accent={accent}
          accentSoft={accentSoft}
          textPrimary={filterPanel.textPrimary}
          mutedText={filterPanel.mutedText}
          defaultExpanded={showBoxes}
          onToggleGenre={onToggleGenre || (() => {})}
          onClearGenres={onClearGenres || (() => {})}
        />

        <RatingFilter
          minRatingValue={minRatingValue}
          accent={accent}
          accentSoft={accentSoft}
          mutedText={filterPanel.mutedText}
          defaultExpanded={showBoxes}
          onMinRatingChange={onMinRatingChange || (() => {})}
        />
      </Box>
    </>
  );

  if (!showBoxes) {
    // Desktop sidebar with unified box with full height
    return (
      <Box sx={{ width: "100%", height: "100%", overflowX: "hidden" }}>
        <Box
          sx={{
            bgcolor: filterPanel.background,
            color: filterPanel.textPrimary,
            p: 2.5,
            height: "100%",
            overflowX: "hidden",
          }}
        >
          <Stack spacing={5}>
            {searchSection}
            {filterSection}
          </Stack>
        </Box>
      </Box>
    );
  }

  // Mobile mode. Boxed layout with spacing
  // When in boxed (mobile) mode, use full width so the panel fills the drawer
  return (
    <Box sx={{ width: showBoxes ? "100%" : width, overflowX: "hidden" }}>
      <Stack spacing={2}>
        <Paper
          elevation={0}
          sx={{
            borderRadius: 2,
            p: 1.5,
            pt: 1,
            bgcolor: filterPanel.background,
            color: filterPanel.textPrimary,
          }}
        >
          {searchSection}
        </Paper>

        <Paper
          elevation={0}
          sx={{
            borderRadius: 2,
            p: 1.5,
            pb: 1.5,
            pt: 1.5,
            bgcolor: filterPanel.background,
            color: filterPanel.textPrimary,
          }}
        >
          {filterSection}
        </Paper>
      </Stack>
    </Box>
  );
}
