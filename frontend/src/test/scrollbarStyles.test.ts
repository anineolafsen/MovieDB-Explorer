import { describe, it, expect } from "vitest";
import { createTheme } from "@mui/material/styles";
import { getScrollbarStyles } from "../lib/scrollbarStyles";

describe("scrollbarStyles", () => {
  describe("getScrollbarStyles", () => {
    it("returns scrollbar styles for light theme", () => {
      const theme = createTheme({ palette: { mode: "light" } });
      const styles = getScrollbarStyles(theme);

      expect(styles).toBeDefined();
      expect(styles["&::-webkit-scrollbar"]).toBeDefined();
      expect(styles["&::-webkit-scrollbar-track"]).toBeDefined();
      expect(styles["&::-webkit-scrollbar-thumb"]).toBeDefined();
      expect(styles.scrollbarWidth).toBe("thin");
    });

    it("returns scrollbar styles for dark theme", () => {
      const theme = createTheme({ palette: { mode: "dark" } });
      const styles = getScrollbarStyles(theme);

      expect(styles).toBeDefined();
      expect(styles["&::-webkit-scrollbar-track"]).toHaveProperty(
        "backgroundColor"
      );
      expect(styles["&::-webkit-scrollbar-thumb"]).toHaveProperty(
        "backgroundColor"
      );
    });

    it("sets correct scrollbar width and height", () => {
      const theme = createTheme();
      const styles = getScrollbarStyles(theme);

      expect(styles["&::-webkit-scrollbar"]).toEqual({
        width: "8px",
        height: "8px",
      });
    });

    it("includes hover and active states for scrollbar thumb", () => {
      const theme = createTheme();
      const styles = getScrollbarStyles(theme);

      const thumbStyles = styles["&::-webkit-scrollbar-thumb"];
      expect(thumbStyles).toHaveProperty("&:hover");
      expect(thumbStyles).toHaveProperty("&:active");
    });

    it("sets Firefox scrollbar properties", () => {
      const theme = createTheme();
      const styles = getScrollbarStyles(theme);

      expect(styles.scrollbarWidth).toBe("thin");
      expect(styles.scrollbarColor).toBeDefined();
    });

    it("uses different colors for light and dark modes", () => {
      const lightTheme = createTheme({ palette: { mode: "light" } });
      const darkTheme = createTheme({ palette: { mode: "dark" } });

      const lightStyles = getScrollbarStyles(lightTheme);
      const darkStyles = getScrollbarStyles(darkTheme);

      expect(
        lightStyles["&::-webkit-scrollbar-track"].backgroundColor
      ).not.toBe(darkStyles["&::-webkit-scrollbar-track"].backgroundColor);
    });
  });
});
