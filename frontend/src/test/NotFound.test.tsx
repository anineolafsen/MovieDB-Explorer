import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import NotFound from "../pages/NotFound";

describe("<NotFound />", () => {
  it("renders 404 heading", () => {
    render(<NotFound />);

    expect(
      screen.getByRole("heading", { name: /404 - page not found/i })
    ).toBeInTheDocument();
  });

  it("displays the correct error message", () => {
    render(<NotFound />);

    expect(screen.getByText(/404 - page not found/i)).toBeInTheDocument();
  });

  it("matches snapshot", () => {
    const { asFragment } = render(<NotFound />);
    expect(asFragment()).toMatchSnapshot();
  });
});
