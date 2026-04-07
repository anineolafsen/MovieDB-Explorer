import type { Theme } from "@mui/material/styles";

/**
 * Custom scrollbar styles for MUI components
 * Creates a styled scrollbar that matches the theme
 */
export const getScrollbarStyles = (theme: Theme) => ({
  // Webkit browsers (Chrome, Safari, Edge)
  "&::-webkit-scrollbar": {
    width: "8px",
    height: "8px",
  },
  "&::-webkit-scrollbar-track": {
    backgroundColor:
      theme.palette.mode === "dark"
        ? "rgba(255, 255, 255, 0.05)"
        : "rgba(0, 0, 0, 0.05)",
    borderRadius: "4px",
  },
  "&::-webkit-scrollbar-thumb": {
    backgroundColor:
      theme.palette.mode === "dark"
        ? "rgba(255, 255, 255, 0.2)"
        : "rgba(0, 0, 0, 0.2)",
    borderRadius: "4px",
    "&:hover": {
      backgroundColor:
        theme.palette.mode === "dark"
          ? "rgba(255, 255, 255, 0.3)"
          : "rgba(0, 0, 0, 0.3)",
    },
    "&:active": {
      backgroundColor:
        theme.palette.mode === "dark"
          ? "rgba(255, 255, 255, 0.4)"
          : "rgba(0, 0, 0, 0.4)",
    },
  },
  // Firefox
  scrollbarWidth: "thin" as const,
  scrollbarColor:
    theme.palette.mode === "dark"
      ? "rgba(255, 255, 255, 0.2) rgba(255, 255, 255, 0.05)"
      : "rgba(0, 0, 0, 0.2) rgba(0, 0, 0, 0.05)",
});
