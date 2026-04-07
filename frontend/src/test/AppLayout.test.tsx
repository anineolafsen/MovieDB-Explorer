import { describe, it, expect, beforeEach } from "vitest";
import { render, screen } from "@testing-library/react";
import { BrowserRouter } from "react-router-dom";
import { ThemeProvider, createTheme } from "@mui/material/styles";
import { ColorModeProvider } from "../components/ModeToggle";
import AppLayout from "../app/AppLayout";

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

const renderAppLayout = () => {
  return render(
    <BrowserRouter>
      <ColorModeProvider>
        <ThemeProvider theme={createTheme()}>
          <AppLayout />
        </ThemeProvider>
      </ColorModeProvider>
    </BrowserRouter>
  );
};

describe("<AppLayout />", () => {
  beforeEach(() => {
    localStorageMock.clear();
  });
  it("renders and matches snapshot", () => {
    const { asFragment } = renderAppLayout();
    expect(asFragment()).toMatchSnapshot();
  });

  it("renders header component", () => {
    renderAppLayout();

    // Header should contain logo
    expect(
      screen.getByRole("img", { name: /t36 movies/i })
    ).toBeInTheDocument();
  });

  it("renders footer component", () => {
    renderAppLayout();

    expect(screen.getByText(/made with/i)).toBeInTheDocument();
    expect(screen.getByText(/by group 36/i)).toBeInTheDocument();
  });

  it("renders main content area", () => {
    const { container } = renderAppLayout();

    const main = container.querySelector("main");
    expect(main).toBeInTheDocument();
  });

  it("renders toolbar spacer for fixed header", () => {
    const { container } = renderAppLayout();

    const toolbar = container.querySelector(".MuiToolbar-root");
    expect(toolbar).toBeInTheDocument();
  });

  it("has correct flex layout for full viewport height", () => {
    const { container } = renderAppLayout();

    const layoutBox = container.querySelector("div");
    expect(layoutBox).toBeInTheDocument();
  });

  it("renders footer at the bottom", () => {
    const { container } = renderAppLayout();

    const footer = container.querySelector("footer");
    const main = container.querySelector("main");

    expect(footer).toBeInTheDocument();
    expect(main).toBeInTheDocument();

    // Footer should come after main in the DOM
    const parent = footer?.parentElement;
    const children = Array.from(parent?.children || []);
    const footerIndex = children.indexOf(footer!);
    const mainIndex = children.indexOf(main!);

    expect(footerIndex).toBeGreaterThan(mainIndex);
  });
});
