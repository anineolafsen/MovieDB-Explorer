import { describe, it, expect, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { ThemeProvider, createTheme } from "@mui/material/styles";
import MovieFilterPanel from "../components/MovieFilterPanel";

// Create theme with filterPanel palette
const testTheme = createTheme({
  palette: {
    mode: "light",
    primary: { main: "#875dc1ff" },
    filterPanel: {
      background: "#e0dcf1ff",
      innerBackground: "#ede9fe",
      accordionBackground: "#bab3c9b5",
      textPrimary: "#241b3a",
      mutedText: "rgba(36,27,58,0.7)",
      border: "rgba(135,93,193,0.25)",
    },
  },
});

const renderWithTheme = (ui: React.ReactElement) =>
  render(<ThemeProvider theme={testTheme}>{ui}</ThemeProvider>);

describe("<MovieFilterPanel />", () => {
  const defaultProps = {
    genres: ["Action", "Comedy", "Drama"],
    minYear: 1970,
    maxYear: 2024,
    width: 280,
    searchValue: "",
    appliedSearch: "",
    onSearchInputChange: vi.fn(),
    onSearchApply: vi.fn(),
    onYearRangeChange: vi.fn(),
    isSearchPending: false,
    yearRange: [1970, 2024] as [number, number],
    selectedGenres: [],
    onToggleGenre: vi.fn(),
    onClearGenres: vi.fn(),
    minRatingValue: 0,
    onMinRatingChange: vi.fn(),
    showBoxes: false,
  };

  it("renders and matches snapshot", () => {
    const { asFragment } = renderWithTheme(
      <MovieFilterPanel {...defaultProps} />
    );
    expect(asFragment()).toMatchSnapshot();
  });

  it("renders search, year, genre, and rating filters", () => {
    renderWithTheme(<MovieFilterPanel {...defaultProps} />);

    expect(screen.getByPlaceholderText(/type a movie/i)).toBeInTheDocument();
    expect(screen.getByText(/^Year/i)).toBeInTheDocument();
    expect(screen.getByText("Genres")).toBeInTheDocument();
    expect(screen.getByText("Rating")).toBeInTheDocument();
  });

  it("renders Clear all button when filters are active", () => {
    renderWithTheme(
      <MovieFilterPanel {...defaultProps} selectedGenres={["Action"]} />
    );

    expect(
      screen.getByRole("button", { name: /clear all/i })
    ).toBeInTheDocument();
  });

  it("does not render Clear all button when no filters are active", () => {
    renderWithTheme(<MovieFilterPanel {...defaultProps} />);

    expect(
      screen.queryByRole("button", { name: /clear all/i })
    ).not.toBeInTheDocument();
  });

  it("shows Clear all button when year range is modified", () => {
    renderWithTheme(
      <MovieFilterPanel {...defaultProps} yearRange={[1990, 2020]} />
    );

    expect(
      screen.getByRole("button", { name: /clear all/i })
    ).toBeInTheDocument();
  });

  it("shows Clear all button when rating is set", () => {
    renderWithTheme(<MovieFilterPanel {...defaultProps} minRatingValue={3} />);

    expect(
      screen.getByRole("button", { name: /clear all/i })
    ).toBeInTheDocument();
  });

  it("shows Clear all button when search is applied", () => {
    renderWithTheme(
      <MovieFilterPanel {...defaultProps} appliedSearch="Inception" />
    );

    expect(
      screen.getByRole("button", { name: /clear all/i })
    ).toBeInTheDocument();
  });

  it("clears all filters when Clear all is clicked", () => {
    renderWithTheme(
      <MovieFilterPanel
        {...defaultProps}
        selectedGenres={["Action"]}
        yearRange={[1990, 2020]}
        minRatingValue={3}
      />
    );

    const clearAllButton = screen.getByRole("button", { name: /clear all/i });
    fireEvent.click(clearAllButton);

    expect(defaultProps.onYearRangeChange).toHaveBeenCalledWith([1970, 2024]);
    expect(defaultProps.onClearGenres).toHaveBeenCalled();
    expect(defaultProps.onMinRatingChange).toHaveBeenCalledWith(0);
    expect(defaultProps.onSearchApply).toHaveBeenCalledWith("");
  });

  it("renders in desktop mode (no boxes) with full width", () => {
    renderWithTheme(<MovieFilterPanel {...defaultProps} showBoxes={false} />);

    // Desktop mode renders all filters
    expect(screen.getByPlaceholderText(/type a movie/i)).toBeInTheDocument();
    expect(screen.getByText("Search")).toBeInTheDocument();
    expect(screen.getByText("Filter")).toBeInTheDocument();
  });

  it("renders in mobile mode (with boxes)", () => {
    const { container } = renderWithTheme(
      <MovieFilterPanel {...defaultProps} showBoxes={true} />
    );

    // Mobile mode should have Paper elements
    const papers = container.querySelectorAll(".MuiPaper-root");
    expect(papers.length).toBeGreaterThan(0);
  });

  it("passes search props correctly to SearchFilter", () => {
    const mockOnSearchApply = vi.fn();
    renderWithTheme(
      <MovieFilterPanel
        {...defaultProps}
        searchValue="test"
        onSearchApply={mockOnSearchApply}
      />
    );

    const input = screen.getByPlaceholderText(/type a movie/i);
    expect(input).toHaveValue("test");
  });

  it("displays all provided genres", () => {
    renderWithTheme(
      <MovieFilterPanel
        {...defaultProps}
        genres={["Action", "Comedy", "Drama", "Thriller"]}
      />
    );

    expect(screen.getByText("Action")).toBeInTheDocument();
    expect(screen.getByText("Comedy")).toBeInTheDocument();
    expect(screen.getByText("Drama")).toBeInTheDocument();
    expect(screen.getByText("Thriller")).toBeInTheDocument();
  });
});
