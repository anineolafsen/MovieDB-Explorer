import { describe, it, expect, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { ThemeProvider, createTheme } from "@mui/material/styles";
import GenreFilter from "../components/GenreFilter";

const renderWithTheme = (ui: React.ReactElement) =>
  render(<ThemeProvider theme={createTheme()}>{ui}</ThemeProvider>);

describe("<GenreFilter />", () => {
  const defaultProps = {
    genres: ["Action", "Comedy", "Drama", "Thriller"],
    selectedGenres: [],
    accent: "#1976d2",
    accentSoft: "#90caf9",
    textPrimary: "#000",
    mutedText: "#666",
    defaultExpanded: true,
    onToggleGenre: vi.fn(),
    onClearGenres: vi.fn(),
  };

  it("renders and matches snapshot", () => {
    const { asFragment } = renderWithTheme(<GenreFilter {...defaultProps} />);
    expect(asFragment()).toMatchSnapshot();
  });

  it("renders all genres in alphabetical order", () => {
    renderWithTheme(<GenreFilter {...defaultProps} />);

    expect(screen.getByText("Action")).toBeInTheDocument();
    expect(screen.getByText("Comedy")).toBeInTheDocument();
    expect(screen.getByText("Drama")).toBeInTheDocument();
    expect(screen.getByText("Thriller")).toBeInTheDocument();

    // Check if they are in alphabetical order
    const labels = screen.getAllByRole("checkbox").map((checkbox) => {
      const label = checkbox.closest("label");
      return label?.textContent || "";
    });

    expect(labels).toEqual(["Action", "Comedy", "Drama", "Thriller"]);
  });

  it("shows selected genres as checked", () => {
    renderWithTheme(
      <GenreFilter {...defaultProps} selectedGenres={["Action", "Drama"]} />
    );

    const actionCheckbox = screen.getByRole("checkbox", { name: /action/i });
    const dramaCheckbox = screen.getByRole("checkbox", { name: /drama/i });
    const comedyCheckbox = screen.getByRole("checkbox", { name: /comedy/i });

    expect(actionCheckbox).toBeChecked();
    expect(dramaCheckbox).toBeChecked();
    expect(comedyCheckbox).not.toBeChecked();
  });

  it("calls onToggleGenre when checkbox is clicked", () => {
    const mockOnToggle = vi.fn();
    renderWithTheme(
      <GenreFilter {...defaultProps} onToggleGenre={mockOnToggle} />
    );

    const actionCheckbox = screen.getByRole("checkbox", { name: /action/i });
    fireEvent.click(actionCheckbox);

    expect(mockOnToggle).toHaveBeenCalledWith("Action");
  });

  it("calls onClearGenres when Clear button is clicked", () => {
    const mockOnClear = vi.fn();
    renderWithTheme(
      <GenreFilter
        {...defaultProps}
        selectedGenres={["Action"]}
        onClearGenres={mockOnClear}
      />
    );

    const clearButton = screen.getByRole("button", { name: /clear/i });
    fireEvent.click(clearButton);

    expect(mockOnClear).toHaveBeenCalled();
  });

  it("disables Clear button when no genres are selected", () => {
    renderWithTheme(<GenreFilter {...defaultProps} selectedGenres={[]} />);

    const clearButton = screen.getByRole("button", { name: /clear/i });
    expect(clearButton).toBeDisabled();
  });

  it("enables Clear button when genres are selected", () => {
    renderWithTheme(
      <GenreFilter {...defaultProps} selectedGenres={["Action"]} />
    );

    const clearButton = screen.getByRole("button", { name: /clear/i });
    expect(clearButton).not.toBeDisabled();
  });

  it("renders with accordion expanded by default", () => {
    const { container } = renderWithTheme(<GenreFilter {...defaultProps} />);

    const accordion = container.querySelector(".MuiAccordion-root");
    expect(accordion).toHaveClass("Mui-expanded");
  });

  it("renders Genres heading", () => {
    renderWithTheme(<GenreFilter {...defaultProps} />);

    expect(screen.getByText("Genres")).toBeInTheDocument();
  });
});
