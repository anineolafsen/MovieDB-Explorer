import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import ModeToggle, {
  ColorModeProvider,
  useColorMode,
} from "../components/ModeToggle";

// Mock localStorage
const localStorageMock = (() => {
  let store: Record<string, string> = {};
  return {
    getItem: (key: string) => store[key] || null,
    setItem: (key: string, value: string) => {
      store[key] = value;
    },
    clear: () => {
      store = {};
    },
  };
})();

beforeEach(() => {
  Object.defineProperty(window, "localStorage", {
    value: localStorageMock,
    writable: true,
  });
  localStorageMock.clear();
});

const TestComponent = ({
  onThemeChange = vi.fn(),
}: {
  onThemeChange?: (name: "light" | "dark") => void;
}) => (
  <ColorModeProvider>
    <ModeToggle onThemeChange={onThemeChange} />
  </ColorModeProvider>
);

describe("<ModeToggle />", () => {
  afterEach(() => {
    localStorageMock.clear();
  });

  it("renders and matches snapshot", () => {
    const { asFragment } = render(<TestComponent />);
    expect(asFragment()).toMatchSnapshot();
  });

  it("renders light and dark mode buttons", () => {
    render(<TestComponent />);

    expect(screen.getByLabelText(/light theme/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/dark theme/i)).toBeInTheDocument();
  });

  it("defaults to light mode", () => {
    render(<TestComponent />);

    const lightButton = screen.getByLabelText(/light theme/i);
    expect(lightButton).toHaveClass("Mui-selected");
  });

  it("switches to dark mode when clicked", () => {
    render(<TestComponent />);

    const darkButton = screen.getByLabelText(/dark theme/i);
    fireEvent.click(darkButton);

    expect(darkButton).toHaveClass("Mui-selected");
  });

  it("calls onThemeChange callback when toggled", () => {
    const mockOnThemeChange = vi.fn();
    render(<TestComponent onThemeChange={mockOnThemeChange} />);

    const darkButton = screen.getByLabelText(/dark theme/i);
    fireEvent.click(darkButton);

    expect(mockOnThemeChange).toHaveBeenCalledWith("dark");
  });

  it("persists theme preference to localStorage", () => {
    render(<TestComponent />);

    const darkButton = screen.getByLabelText(/dark theme/i);
    fireEvent.click(darkButton);

    expect(localStorageMock.getItem("theme-name")).toBe("dark");
  });

  it("renders with different sizes", () => {
    const { rerender } = render(
      <ColorModeProvider>
        <ModeToggle size="small" />
      </ColorModeProvider>
    );

    let buttonGroup = screen.getByRole("group", { name: /theme selection/i });
    expect(buttonGroup).toBeInTheDocument();

    rerender(
      <ColorModeProvider>
        <ModeToggle size="large" />
      </ColorModeProvider>
    );

    buttonGroup = screen.getByRole("group", { name: /theme selection/i });
    expect(buttonGroup).toBeInTheDocument();
  });

  it("shows left label when showLeftLabel is true", () => {
    render(
      <ColorModeProvider>
        <ModeToggle showLeftLabel leftLabel="Theme:" />
      </ColorModeProvider>
    );

    expect(screen.getByText("Theme:")).toBeInTheDocument();
  });
});

describe("useColorMode hook", () => {
  it("provides theme context values", () => {
    let contextValue: ReturnType<typeof useColorMode> | null = null;

    function TestHookComponent() {
      contextValue = useColorMode();
      return null;
    }

    render(
      <ColorModeProvider>
        <TestHookComponent />
      </ColorModeProvider>
    );

    expect(contextValue).not.toBeNull();
    expect((contextValue as any)?.name).toBe("light");
    expect(typeof (contextValue as any)?.setName).toBe("function");
    expect(typeof (contextValue as any)?.toggle).toBe("function");
  });

  it("toggle function switches between themes", () => {
    let contextValue: ReturnType<typeof useColorMode> | null = null;

    function TestHookComponent() {
      contextValue = useColorMode();
      return <button onClick={contextValue.toggle}>Toggle</button>;
    }

    render(
      <ColorModeProvider>
        <TestHookComponent />
      </ColorModeProvider>
    );

    expect((contextValue as any)?.name).toBe("light");

    const toggleButton = screen.getByRole("button", { name: /toggle/i });
    fireEvent.click(toggleButton);

    expect((contextValue as any)?.name).toBe("dark");

    fireEvent.click(toggleButton);

    expect((contextValue as any)?.name).toBe("light");
  });
});
