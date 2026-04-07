import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { ThemeProvider, createTheme } from "@mui/material/styles";
import Footer from "../components/Footer";

const renderWithTheme = (ui: React.ReactElement) =>
  render(<ThemeProvider theme={createTheme()}>{ui}</ThemeProvider>);

describe("<Footer />", () => {
  it("renders the footer text correctly", () => {
    renderWithTheme(<Footer />);

    expect(screen.getByText(/made with/i)).toBeInTheDocument();
    expect(screen.getByText(/by group 36/i)).toBeInTheDocument();
  });

  it("renders the heart icon", () => {
    const { container } = renderWithTheme(<Footer />);

    const heartIcon = container.querySelector('[data-testid="FavoriteIcon"]');
    expect(heartIcon).toBeInTheDocument();
  });

  it("renders as a footer element", () => {
    const { container } = renderWithTheme(<Footer />);

    const footer = container.querySelector("footer");
    expect(footer).toBeInTheDocument();
  });

  it("matches snapshot", () => {
    const { asFragment } = renderWithTheme(<Footer />);
    expect(asFragment()).toMatchSnapshot();
  });
});
