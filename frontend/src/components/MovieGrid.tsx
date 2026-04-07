import { Box, Pagination, Stack, Typography } from "@mui/material";
import MovieCard from "./MovieCard";

export type Movie = {
  id: string | number;
  title: string;
  imgCover?: string;
  year: number;
  ratingAvg: number; // 0–5
};

type Breakpoint = "xs" | "sm" | "md" | "lg" | "xl";

type MovieGridProps = {
  movies: Movie[];
  rows?: number;
  gap?: number | string;
  page?: number;
  onPageChange?: (page: number) => void;
  columnsByBreakpoint?: Partial<Record<Breakpoint, 1 | 2 | 3 | 4>>;
  totalPages?: number;
};

export default function MovieGrid({
  movies,
  gap = 2,
  page: controlledPage,
  onPageChange,
  columnsByBreakpoint,
  totalPages,
}: MovieGridProps) {
  // Column layout: 1 col on mobile, 2 on tablet, 3 on medium, 4 on large desktops
  const colsMap = {
    xs: 1 as 1 | 2 | 3 | 4,
    sm: 2 as 1 | 2 | 3 | 4,
    md: 3 as 1 | 2 | 3 | 4,
    lg: 4 as 1 | 2 | 3 | 4,
    xl: 4 as 1 | 2 | 3 | 4,
    ...(columnsByBreakpoint ?? {}),
  };

  const visible = movies;
  const pageCount = totalPages ?? 1;
  const page = controlledPage ?? 1;

  const handleChange = (_: unknown, next: number) => {
    onPageChange?.(next);
  };

  return (
    <Stack spacing={2}>
      <Box
        role="list"
        sx={{
          display: "grid",
          gap,
          gridTemplateColumns: {
            xs: `repeat(${colsMap.xs}, minmax(0, 1fr))`,
            sm: `repeat(${colsMap.sm}, minmax(0, 1fr))`,
            md: `repeat(${colsMap.md}, minmax(0, 1fr))`,
            lg: `repeat(${colsMap.lg}, minmax(0, 1fr))`,
            xl: `repeat(${colsMap.xl}, minmax(0, 1fr))`,
          },
          alignItems: "start",
        }}
      >
        {visible.map((m) => (
          <Box key={m.id} role="listitem">
            <MovieCard
              id={m.id}
              title={m.title}
              imgCover={m.imgCover}
              year={m.year}
              ratingAvg={m.ratingAvg}
              width="100%"
              originPage={page}
            />
          </Box>
        ))}
      </Box>

      {movies.length === 0 && (
        <Typography variant="body2" sx={{ opacity: 0.7 }}>
          No movies to display.
        </Typography>
      )}

      {/* Only show pagination if there is more than 1 page */}
      {pageCount > 1 && (
        <Box sx={{ display: "flex", justifyContent: "center" }}>
          <Pagination
            count={pageCount}
            page={page}
            onChange={handleChange}
            aria-label="Movie grid pagination"
            hidePrevButton={page === 1}
            hideNextButton={page === pageCount}
          />
        </Box>
      )}
    </Stack>
  );
}
