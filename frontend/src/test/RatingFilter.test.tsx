import { describe, it, expect, vi } from "vitest";
import { render, screen, fireEvent, within } from "@testing-library/react";
import { ThemeProvider, createTheme } from "@mui/material/styles";
import RatingFilter from "../components/RatingFilter";

const renderWithTheme = (ui: React.ReactElement) =>
  render(<ThemeProvider theme={createTheme()}>{ui}</ThemeProvider>);

describe("<RatingFilter />", () => {
  const defaultProps = {
    minRatingValue: 0,
    accent: "#1976d2",
    accentSoft: "#90caf9",
    mutedText: "#666",
    defaultExpanded: true,
    onMinRatingChange: vi.fn(),
  };

  it("renders and matches snapshot", () => {
    const { asFragment } = renderWithTheme(<RatingFilter {...defaultProps} />);
    expect(asFragment()).toMatchSnapshot();
  });

  it("renders rating component with initial value", () => {
    renderWithTheme(<RatingFilter {...defaultProps} />);

    expect(screen.getByText("0.0/5")).toBeInTheDocument();
    expect(screen.getByText(/show movies with at least/i)).toBeInTheDocument();
  });

  it("displays the correct rating value", () => {
    renderWithTheme(<RatingFilter {...defaultProps} minRatingValue={3.5} />);

    expect(screen.getByText("3.5/5")).toBeInTheDocument();
  });

  it("calls onMinRatingChange when rating is changed", () => {
    const mockOnChange = vi.fn();
    const { container } = renderWithTheme(
      <RatingFilter {...defaultProps} onMinRatingChange={mockOnChange} />
    );

    const ratingContainer = container.querySelector(".MuiRating-root");
    expect(ratingContainer).toBeInTheDocument();

    // Find star buttons and click one
    const stars = within(ratingContainer as HTMLElement).getAllByRole("radio");
    fireEvent.click(stars[2]); // Click 3rd star

    expect(mockOnChange).toHaveBeenCalled();
  });

  it("calls onMinRatingChange with 0 when Clear button is clicked", () => {
    const mockOnChange = vi.fn();
    renderWithTheme(
      <RatingFilter
        {...defaultProps}
        minRatingValue={4}
        onMinRatingChange={mockOnChange}
      />
    );

    const clearButton = screen.getByRole("button", { name: /clear/i });
    fireEvent.click(clearButton);

    expect(mockOnChange).toHaveBeenCalledWith(0);
  });

  it("updates display when minRatingValue prop changes", () => {
    const { rerender } = renderWithTheme(<RatingFilter {...defaultProps} />);

    expect(screen.getByText("0.0/5")).toBeInTheDocument();

    rerender(
      <ThemeProvider theme={createTheme()}>
        <RatingFilter {...defaultProps} minRatingValue={4.5} />
      </ThemeProvider>
    );

    expect(screen.getByText("4.5/5")).toBeInTheDocument();
  });

  it("renders with accordion expanded by default", () => {
    const { container } = renderWithTheme(<RatingFilter {...defaultProps} />);

    const accordion = container.querySelector(".MuiAccordion-root");
    expect(accordion).toHaveClass("Mui-expanded");
  });

  it("renders Rating heading", () => {
    renderWithTheme(<RatingFilter {...defaultProps} />);

    expect(screen.getByText("Rating")).toBeInTheDocument();
  });

  it("renders Clear button", () => {
    renderWithTheme(<RatingFilter {...defaultProps} />);

    expect(screen.getByRole("button", { name: /clear/i })).toBeInTheDocument();
  });
});
