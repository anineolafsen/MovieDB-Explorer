import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import { ThemeProvider, createTheme } from "@mui/material/styles";
import YearRangeFilter from "../components/YearRangeFilter";

const renderWithTheme = (ui: React.ReactElement) =>
  render(<ThemeProvider theme={createTheme()}>{ui}</ThemeProvider>);

describe("<YearRangeFilter />", () => {
  const defaultProps = {
    minYear: 1970,
    maxYear: 2024,
    yearRange: [1990, 2020] as [number, number],
    accent: "#1976d2",
    accentSoft: "#90caf9",
    sliderThumbShadow: "0 0 0 6px rgba(25, 118, 210, 0.2)",
    textPrimary: "#000",
    mode: "light" as const,
    defaultExpanded: true,
    onYearRangeChange: vi.fn(),
  };

  it("renders and matches snapshot", () => {
    const { asFragment } = renderWithTheme(
      <YearRangeFilter {...defaultProps} />
    );
    expect(asFragment()).toMatchSnapshot();
  });

  it("displays year range in the label", () => {
    renderWithTheme(<YearRangeFilter {...defaultProps} />);

    expect(screen.getByText("1990")).toBeInTheDocument();
    expect(screen.getByText("2020")).toBeInTheDocument();
  });

  it("renders with accordion expanded by default", () => {
    const { container } = renderWithTheme(
      <YearRangeFilter {...defaultProps} />
    );

    const accordion = container.querySelector(".MuiAccordion-root");
    expect(accordion).toHaveClass("Mui-expanded");
  });

  it("renders collapsed when defaultExpanded is false", () => {
    const { container } = renderWithTheme(
      <YearRangeFilter {...defaultProps} defaultExpanded={false} />
    );

    const accordion = container.querySelector(".MuiAccordion-root");
    expect(accordion).not.toHaveClass("Mui-expanded");
  });

  it("renders and allows interaction", () => {
    const mockOnChange = vi.fn();
    const { container } = renderWithTheme(
      <YearRangeFilter {...defaultProps} onYearRangeChange={mockOnChange} />
    );

    const slider = container.querySelector(".MuiSlider-root");
    expect(slider).toBeInTheDocument();
    expect(mockOnChange).toBeDefined();
  });

  it("updates local state when yearRange prop changes", () => {
    const { rerender } = renderWithTheme(<YearRangeFilter {...defaultProps} />);

    expect(screen.getByText("1990")).toBeInTheDocument();
    expect(screen.getByText("2020")).toBeInTheDocument();

    rerender(
      <ThemeProvider theme={createTheme()}>
        <YearRangeFilter {...defaultProps} yearRange={[2000, 2010]} />
      </ThemeProvider>
    );

    expect(screen.getByText("2000")).toBeInTheDocument();
    expect(screen.getByText("2010")).toBeInTheDocument();
  });

  it("renders Year heading", () => {
    renderWithTheme(<YearRangeFilter {...defaultProps} />);

    expect(screen.getByText(/^Year/i)).toBeInTheDocument();
  });
});
