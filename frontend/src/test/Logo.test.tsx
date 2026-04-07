import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { ThemeProvider, createTheme } from "@mui/material/styles";
import Logo from "../components/Logo";

const renderWithTheme = (ui: React.ReactElement) =>
  render(<ThemeProvider theme={createTheme()}>{ui}</ThemeProvider>);

describe("<Logo />", () => {
  it("renders the logo SVG", () => {
    renderWithTheme(<Logo />);

    const logo = screen.getByRole("img", { name: /t36 movies/i });
    expect(logo).toBeInTheDocument();
  });

  it("renders with custom title", () => {
    renderWithTheme(<Logo title="Custom Title" />);

    const logo = screen.getByRole("img", { name: /custom title/i });
    expect(logo).toBeInTheDocument();
  });

  it("renders with custom height", () => {
    const { container } = renderWithTheme(<Logo height={64} />);

    const svg = container.querySelector("svg");
    expect(svg).toHaveAttribute("height", "64");
  });

  it("renders with custom width", () => {
    const { container } = renderWithTheme(<Logo width={200} />);

    const svg = container.querySelector("svg");
    expect(svg).toHaveAttribute("width", "200");
  });

  it("renders without title as decorative (aria-hidden)", () => {
    const { container } = renderWithTheme(<Logo title="" />);

    const svg = container.querySelector("svg");
    expect(svg).toHaveAttribute("aria-hidden", "true");
    expect(svg).not.toHaveAttribute("aria-label");
  });

  it("matches snapshot", () => {
    const { asFragment } = renderWithTheme(<Logo />);
    expect(asFragment()).toMatchSnapshot();
  });
});
