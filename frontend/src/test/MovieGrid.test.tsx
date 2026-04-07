import type { ReactElement } from "react";
import type { Movie } from "../types/movie";
import { describe, it, expect, beforeEach, afterEach, vi } from "vitest";
import { render, screen, within } from "@testing-library/react";
import { BrowserRouter } from "react-router-dom";
import { ThemeProvider, createTheme } from "@mui/material/styles";
import * as mui from "@mui/material";
import MovieGrid from "../components/MovieGrid";

// Mock @mui/material so we can control useMediaQuery in ESM
vi.mock("@mui/material", async () => {
  const actual =
    await vi.importActual<typeof import("@mui/material")>("@mui/material");
  return {
    ...actual,
    useMediaQuery: vi.fn(), // will be set in beforeEach
  };
});

const renderWithTheme = (ui: ReactElement) =>
  render(
    <BrowserRouter>
      <ThemeProvider theme={createTheme()}>{ui}</ThemeProvider>
    </BrowserRouter>
  );

// Generate predictable test data
const genMovies = (n: number): Movie[] =>
  Array.from({ length: n }, (_, i) => {
    const id = i + 1;
    return {
      id,
      title: `Movie #${id}`,
      year: 2000 + (i % 25),
      ratingAvg: (i % 51) / 10, // 0.0–5.0
    };
  });

/** Helper: get the grid's list (exclude the Pagination <ul> inside <nav>) */
const getGridList = () => {
  const lists = screen.queryAllByRole("list");
  const grid = lists.find((el) => !el.closest("nav"));
  if (!grid) throw new Error("Grid list not found");
  return grid;
};

beforeEach(() => {
  // Force all breakpoints to "false" so we land on xs
  vi.mocked(mui.useMediaQuery).mockReturnValue(false);
});

afterEach(() => {
  vi.clearAllMocks();
});

describe("<MovieGrid />", () => {
  it("renders and matches snapshot", () => {
    const movies = genMovies(3);
    const { asFragment } = renderWithTheme(
      <MovieGrid movies={movies} totalPages={1} page={1} />
    );
    expect(asFragment()).toMatchSnapshot();
  });

  it("renders all movies in a single-column layout", () => {
    const movies = genMovies(5);

    renderWithTheme(
      <MovieGrid
        movies={movies}
        totalPages={1}
        page={1}
        columnsByBreakpoint={{ xs: 1, sm: 1, md: 1, lg: 1, xl: 1 }}
      />
    );

    const list = getGridList();
    const items = within(list).queryAllByRole("listitem");
    expect(items).toHaveLength(5);

    expect(screen.getByText("Movie #1")).toBeInTheDocument();
    expect(screen.getByText("Movie #5")).toBeInTheDocument();
  });

  it("does not show pagination when totalPages is 1", () => {
    const movies = genMovies(10);

    renderWithTheme(<MovieGrid movies={movies} totalPages={1} page={1} />);

    // No pagination should be visible
    expect(screen.queryByRole("navigation")).not.toBeInTheDocument();
  });

  it("shows pagination when totalPages is greater than 1", () => {
    const movies = genMovies(10);

    renderWithTheme(<MovieGrid movies={movies} totalPages={3} page={1} />);

    // Pagination should be visible
    expect(screen.getByRole("navigation")).toBeInTheDocument();
  });

  it("shows empty state when there are no movies", () => {
    renderWithTheme(<MovieGrid movies={[]} totalPages={0} page={1} />);

    expect(screen.getByText(/No movies to display\./i)).toBeInTheDocument();
  });
});
