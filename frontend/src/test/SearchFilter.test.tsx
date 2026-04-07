import { describe, it, expect, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { ThemeProvider, createTheme } from "@mui/material/styles";
import SearchFilter from "../components/SearchFilter";

const renderWithTheme = (ui: React.ReactElement) =>
  render(<ThemeProvider theme={createTheme()}>{ui}</ThemeProvider>);

describe("<SearchFilter />", () => {
  const defaultProps = {
    searchValue: "",
    appliedSearch: "",
    isSearchPending: false,
    accent: "#1976d2",
    inputBackground: "#f5f5f5",
    inputBorder: "#e0e0e0",
    inputBorderHover: "#bdbdbd",
    placeholderColor: "#666",
    onSearchInputChange: vi.fn(),
    onSearchApply: vi.fn(),
  };

  it("renders and matches snapshot", () => {
    const { asFragment } = renderWithTheme(<SearchFilter {...defaultProps} />);
    expect(asFragment()).toMatchSnapshot();
  });

  it("renders search input and button", () => {
    renderWithTheme(<SearchFilter {...defaultProps} />);

    expect(screen.getByPlaceholderText(/type a movie/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/search/i)).toBeInTheDocument();
  });

  it("calls onSearchInputChange when typing", () => {
    const mockOnChange = vi.fn();
    renderWithTheme(
      <SearchFilter {...defaultProps} onSearchInputChange={mockOnChange} />
    );

    const input = screen.getByPlaceholderText(/type a movie/i);
    fireEvent.change(input, { target: { value: "Inception" } });

    expect(mockOnChange).toHaveBeenCalledWith("Inception");
  });

  it("calls onSearchApply when form is submitted", () => {
    const mockOnApply = vi.fn();
    renderWithTheme(
      <SearchFilter
        {...defaultProps}
        searchValue="Inception"
        onSearchApply={mockOnApply}
      />
    );

    const form = screen.getByPlaceholderText(/type a movie/i).closest("form");
    fireEvent.submit(form!);

    expect(mockOnApply).toHaveBeenCalledWith("Inception");
  });

  it("trims search value before applying", () => {
    const mockOnApply = vi.fn();
    renderWithTheme(
      <SearchFilter
        {...defaultProps}
        searchValue="  Inception  "
        onSearchApply={mockOnApply}
      />
    );

    const form = screen.getByPlaceholderText(/type a movie/i).closest("form");
    fireEvent.submit(form!);

    expect(mockOnApply).toHaveBeenCalledWith("Inception");
  });

  it("disables button when search is pending", () => {
    renderWithTheme(<SearchFilter {...defaultProps} isSearchPending={true} />);

    const button = screen.getByLabelText(/search/i);
    expect(button).toBeDisabled();
  });

  it("disables button when searchValue matches appliedSearch", () => {
    renderWithTheme(
      <SearchFilter
        {...defaultProps}
        searchValue="Inception"
        appliedSearch="Inception"
      />
    );

    const button = screen.getByLabelText(/search/i);
    expect(button).toBeDisabled();
  });

  it("enables button when searchValue differs from appliedSearch", () => {
    renderWithTheme(
      <SearchFilter
        {...defaultProps}
        searchValue="Inception"
        appliedSearch="Matrix"
      />
    );

    const button = screen.getByLabelText(/search/i);
    expect(button).not.toBeDisabled();
  });
});
