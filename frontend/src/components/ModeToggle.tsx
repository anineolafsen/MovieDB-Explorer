import * as React from "react";
import {
  ThemeProvider,
  CssBaseline,
  ToggleButton,
  ToggleButtonGroup,
  Stack,
} from "@mui/material";
import type { Theme } from "@mui/material/styles";
import LightModeIcon from "@mui/icons-material/LightMode";
import DarkModeIcon from "@mui/icons-material/DarkMode";

import lightTheme from "../themes/light";
import darkTheme from "../themes/dark";

export type ThemeName = "light" | "dark";
const STORAGE_KEY = "theme-name";

const THEMES: Record<ThemeName, Theme> = {
  light: lightTheme as Theme,
  dark: darkTheme as Theme,
};

function lsGet(key: string): string | null {
  try {
    if (typeof window === "undefined") return null;
    return window.localStorage.getItem(key);
  } catch {
    return null;
  }
}
function lsSet(key: string, val: string) {
  try {
    if (typeof window === "undefined") return;
    window.localStorage.setItem(key, val);
  } catch {}
}

function getInitialThemeName(): ThemeName {
  const saved = lsGet(STORAGE_KEY);
  if (saved === "light" || saved === "dark") return saved;
  if (
    typeof window !== "undefined" &&
    window.matchMedia &&
    window.matchMedia("(prefers-color-scheme: dark)").matches
  ) {
    return "dark";
  }
  return "light";
}

function applyToDocument(name: ThemeName) {
  if (typeof document === "undefined") return;
  const root = document.documentElement;
  root.dataset.theme = name;
  if (name === "dark") root.classList.add("dark");
  else root.classList.remove("dark");
}

export interface ThemeSwitcherContextValue {
  name: ThemeName;
  setName: (n: ThemeName) => void;
  toggle: () => void;
}

const ThemeSwitcherContext =
  React.createContext<ThemeSwitcherContextValue | null>(null);

export function ColorModeProvider({ children }: { children: React.ReactNode }) {
  const [name, setName] = React.useState<ThemeName>(() =>
    getInitialThemeName()
  );

  React.useEffect(() => {
    applyToDocument(name);
    lsSet(STORAGE_KEY, name);
  }, [name]);

  React.useEffect(() => {
    function onStorage(e: StorageEvent) {
      if (
        e.key === STORAGE_KEY &&
        (e.newValue === "light" || e.newValue === "dark")
      ) {
        setName(e.newValue);
      }
    }
    if (typeof window !== "undefined") {
      window.addEventListener("storage", onStorage);
      return () => window.removeEventListener("storage", onStorage);
    }
  }, []);

  const theme = THEMES[name];

  const ctx = React.useMemo<ThemeSwitcherContextValue>(
    () => ({
      name,
      setName,
      toggle: () => setName((p) => (p === "dark" ? "light" : "dark")),
    }),
    [name]
  );

  return (
    <ThemeSwitcherContext.Provider value={ctx}>
      <ThemeProvider theme={theme}>
        <CssBaseline />
        {children}
      </ThemeProvider>
    </ThemeSwitcherContext.Provider>
  );
}

export function useColorMode() {
  const v = React.useContext(ThemeSwitcherContext);
  if (!v)
    throw new Error("useColorMode must be used within <ColorModeProvider>");
  return v;
}

export type ModeToggleProps = {
  size?: "small" | "medium" | "large";
  leftLabel?: string;
  showLeftLabel?: boolean;
  onThemeChange?: (name: ThemeName) => void;
};

const defaultLeftLabel = "Light mode";
function ModeToggle({
  size = "medium",
  leftLabel = defaultLeftLabel,
  showLeftLabel = false,
  onThemeChange,
}: ModeToggleProps) {
  const { name, setName } = useColorMode();

  const setAndNotify = (n: ThemeName) => {
    setName(n);
    onThemeChange?.(n);
  };

  const control = (
    <ToggleButtonGroup
      exclusive
      size={size}
      value={name}
      onChange={(_, v: ThemeName | null) => v && setAndNotify(v)}
      aria-label="Theme selection"
    >
      <ToggleButton value="light" aria-label="Light theme">
        <Stack direction="row" spacing={1} alignItems="center">
          <LightModeIcon fontSize="small" />
          <span>Light</span>
        </Stack>
      </ToggleButton>
      <ToggleButton value="dark" aria-label="Dark theme">
        <Stack direction="row" spacing={1} alignItems="center">
          <DarkModeIcon fontSize="small" />
          <span>Dark</span>
        </Stack>
      </ToggleButton>
    </ToggleButtonGroup>
  );

  if (showLeftLabel) {
    return (
      <Stack direction="row" spacing={1.5} alignItems="center">
        <span aria-hidden style={{ opacity: 0.85 }}>
          {leftLabel}
        </span>
        {control}
      </Stack>
    );
  }
  return control;
}

export default ModeToggle;
export { ModeToggle };
