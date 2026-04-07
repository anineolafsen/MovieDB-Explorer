import type { ReactNode } from "react";
import { Box, useTheme } from "@mui/material";
import { getScrollbarStyles } from "../../lib/scrollbarStyles";

const DEFAULT_HEADER_HEIGHTS = { xs: 56, sm: 64 } as const;

type FilterSidebarProps = {
  children: ReactNode;
  headerHeights?: typeof DEFAULT_HEADER_HEIGHTS;
};

export function FilterSidebar({
  children,
  headerHeights = DEFAULT_HEADER_HEIGHTS,
}: FilterSidebarProps) {
  const theme = useTheme();
  const heightStyles = {
    xs: `calc(100vh - ${headerHeights.xs}px)`,
    sm: `calc(100vh - ${headerHeights.sm}px)`,
  };

  return (
    <Box
      sx={{
        width: "25%",
        minWidth: 280,
        maxWidth: 400,
        flexShrink: 0,
        position: "fixed",
        left: 0,
        top: headerHeights,
        height: heightStyles,
        overflow: "visible",
        zIndex: theme.zIndex.drawer,
      }}
    >
      <Box sx={{ height: "100%", display: "flex", flexDirection: "column" }}>
        <Box
          sx={{
            flex: 1,
            overflowY: "auto",
            overflowX: "hidden",
            pr: 1,
            ...getScrollbarStyles(theme),
          }}
        >
          {children}
        </Box>
      </Box>
    </Box>
  );
}
