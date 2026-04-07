import type { ReactElement } from "react";
import { describe, it, expect } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { BrowserRouter } from "react-router-dom";
import { ThemeProvider, createTheme } from "@mui/material/styles";
import MovieCard from "../components/MovieCard";
import placeholderCover from "../assets/images/placeholder_cover.jpg";

// Helper: render with a basic MUI theme so MUI components behave correctly
const renderWithTheme = (ui: ReactElement) =>
  render(
    <BrowserRouter>
      <ThemeProvider theme={createTheme()}>{ui}</ThemeProvider>
    </BrowserRouter>
  );

describe("<MovieCard />", () => {
  const defaultProps = {
    id: "1",
    title: "Inception",
    year: 2010,
    ratingAvg: 4.5,
  };

  it("renders and matches snapshot", () => {
    const { asFragment } = renderWithTheme(
      <MovieCard {...defaultProps} imgCover="https://example.com/cover.jpg" />
    );
    expect(asFragment()).toMatchSnapshot();
  });

  it("shows title, year and numeric rating", () => {
    renderWithTheme(<MovieCard {...defaultProps} />);

    // Text content
    expect(screen.getByText("Inception")).toBeInTheDocument();
    expect(screen.getByText("2010")).toBeInTheDocument();
    expect(screen.getByText("4.5")).toBeInTheDocument();

    // Overlay element exists (visibility is controlled via CSS on hover/focus)
    expect(document.querySelector(".overlay")).toBeTruthy();
  });

  it("uses provided imgCover when it loads successfully", () => {
    const coverUrl = "https://example.com/ok.jpg";
    renderWithTheme(<MovieCard {...defaultProps} imgCover={coverUrl} />);
    const img = screen.getByRole("img", {
      name: /inception cover/i,
    }) as HTMLImageElement;
    expect(img.src).toContain(coverUrl);
  });

  it("falls back to placeholder image when the cover fails to load", () => {
    renderWithTheme(
      <MovieCard {...defaultProps} imgCover="https://bad.example/404.jpg" />
    );

    const img = screen.getByRole("img", {
      name: /inception cover/i,
    }) as HTMLImageElement;

    // Simulate an image load error
    fireEvent.error(img);

    // After onError, src should point to the placeholder (Vite resolves assets to a string URL)
    expect(img.getAttribute("src")).toContain(placeholderCover);
  });

  it("starts with placeholder when no imgCover is provided", () => {
    renderWithTheme(<MovieCard {...defaultProps} />);
    const img = screen.getByRole("img", {
      name: /inception cover/i,
    }) as HTMLImageElement;
    expect(img.getAttribute("src")).toContain(placeholderCover);
  });
});
