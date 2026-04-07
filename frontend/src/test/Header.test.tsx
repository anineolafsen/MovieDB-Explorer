import { describe, it, expect, vi, beforeEach } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { BrowserRouter } from "react-router-dom";
import Header from "../components/Header";
import { ColorModeProvider } from "../components/ModeToggle";
import { LandingContext } from "../lib/landingContext";

// Mock localStorage
const localStorageMock = (() => {
  let store: Record<string, string> = {};
  return {
    getItem: (key: string) => store[key] || null,
    setItem: (key: string, value: string) => {
      store[key] = value;
    },
    removeItem: (key: string) => {
      delete store[key];
    },
    clear: () => {
      store = {};
    },
  };
})();

Object.defineProperty(window, "localStorage", {
  value: localStorageMock,
  writable: true,
});

const renderHeader = (onLogoClick = vi.fn()) => {
  return render(
    <BrowserRouter>
      <ColorModeProvider>
        <LandingContext.Provider value={{ onLogoClick }}>
          <Header />
        </LandingContext.Provider>
      </ColorModeProvider>
    </BrowserRouter>
  );
};

describe("<Header />", () => {
  let mockOnLogoClick: ReturnType<typeof vi.fn>;

  beforeEach(() => {
    mockOnLogoClick = vi.fn();
    localStorageMock.clear();
  });

  it("renders and matches snapshot", () => {
    const { asFragment } = renderHeader(mockOnLogoClick);
    expect(asFragment()).toMatchSnapshot();
  });

  it("renders the logo and navigation elements", () => {
    renderHeader(mockOnLogoClick);

    // Logo should be present
    expect(
      screen.getByRole("img", { name: /t36 movies/i })
    ).toBeInTheDocument();

    // Theme toggle button should be present
    expect(screen.getByLabelText(/toggle theme/i)).toBeInTheDocument();

    // Login/Account button should be present (when not authenticated, shows login)
    expect(screen.getByLabelText(/sign in/i)).toBeInTheDocument();
  });

  it("calls onLogoClick when logo is clicked", () => {
    renderHeader(mockOnLogoClick);

    const logo = screen.getByRole("img", { name: /t36 movies/i });
    const logoLink = logo.closest("a");

    expect(logoLink).toBeInTheDocument();
    fireEvent.click(logoLink!);

    expect(mockOnLogoClick).toHaveBeenCalledTimes(1);
  });

  it("toggles theme when theme button is clicked", () => {
    renderHeader(mockOnLogoClick);

    const themeButton = screen.getByLabelText(/toggle theme/i);

    // Initial state should show dark mode icon (meaning light mode is active)
    expect(screen.getByTestId("DarkModeIcon")).toBeInTheDocument();

    // Click to toggle
    fireEvent.click(themeButton);

    // After toggle, should show light mode icon (meaning dark mode is active)
    expect(screen.getByTestId("LightModeIcon")).toBeInTheDocument();
  });

  it("renders with correct AppBar styling", () => {
    const { container } = renderHeader(mockOnLogoClick);

    const appBar = container.querySelector("header");
    expect(appBar).toBeInTheDocument();
    expect(appBar).toHaveClass("MuiAppBar-root");
  });

  it("logo link navigates to home", () => {
    renderHeader(mockOnLogoClick);

    const logo = screen.getByRole("img", { name: /t36 movies/i });
    const logoLink = logo.closest("a");

    expect(logoLink).toHaveAttribute("href", "/");
  });
});
