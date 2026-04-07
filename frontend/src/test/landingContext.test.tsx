import { describe, it, expect } from "vitest";
import { render } from "@testing-library/react";
import { LandingContext, useLandingContext } from "../lib/landingContext";

describe("LandingContext", () => {
  it("provides context value to children", () => {
    let contextValue: { onLogoClick: () => void } | null = null;

    function TestComponent() {
      contextValue = useLandingContext();
      return null;
    }

    const mockOnLogoClick = () => {};

    render(
      <LandingContext.Provider value={{ onLogoClick: mockOnLogoClick }}>
        <TestComponent />
      </LandingContext.Provider>
    );

    expect(contextValue).not.toBeNull();
    expect((contextValue as any)?.onLogoClick).toBe(mockOnLogoClick);
  });

  it("returns null when used outside provider", () => {
    let contextValue: ReturnType<typeof useLandingContext> | undefined;

    function TestComponent() {
      contextValue = useLandingContext();
      return null;
    }

    render(<TestComponent />);

    expect(contextValue).toBeNull();
  });

  it("allows calling onLogoClick from context", () => {
    let called = false;
    const mockOnLogoClick = () => {
      called = true;
    };

    function TestComponent() {
      const context = useLandingContext();
      context?.onLogoClick();
      return null;
    }

    render(
      <LandingContext.Provider value={{ onLogoClick: mockOnLogoClick }}>
        <TestComponent />
      </LandingContext.Provider>
    );

    expect(called).toBe(true);
  });
});
