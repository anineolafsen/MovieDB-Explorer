import type { ReactNode } from "react";
import { useCallback } from "react";
import { Box, Drawer, IconButton, Typography, useTheme } from "@mui/material";
import type { DrawerProps } from "@mui/material/Drawer";
import CloseIcon from "@mui/icons-material/Close";
import { getScrollbarStyles } from "../../lib/scrollbarStyles";

type FilterDrawerProps = {
  open: boolean;
  onClose: () => void;
  children: ReactNode;
};

export function FilterDrawer({ open, onClose, children }: FilterDrawerProps) {
  const theme = useTheme();

  const handleDrawerClose = useCallback<NonNullable<DrawerProps["onClose"]>>(
    (_event, reason) => {
      if (reason === "escapeKeyDown") {
        onClose();
      }
    },
    [onClose]
  );

  return (
    <Drawer
      anchor="left"
      open={open}
      onClose={handleDrawerClose}
      ModalProps={{
        keepMounted: true,
        disableScrollLock: true,
        // allow the on-screen keyboard to keep focus inside inputs on mobile;
        // prevents the Drawer from forcibly moving focus which can blur the input
        disableEnforceFocus: true,
      }}
      sx={{
        "& .MuiDrawer-paper": {
          width: "95%",
          maxWidth: 500,
          p: 0,
          bgcolor: theme.palette.filterPanel.background,
          backgroundImage: "none",
          // use 100% so the browser viewport resize (keyboard) doesn't force
          // a full-viewport repaint which may steal focus on some devices
          height: "100%",
          top: 0,
          overflow: "visible",
          zIndex: theme.zIndex.drawer + 1,
        },
      }}
    >
      <Box sx={{ height: "100%", display: "flex", flexDirection: "column" }}>
        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            mb: 2,
            zIndex: 1,
            px: 2,
            pt: 2,
            pb: 1,
          }}
        >
          <Typography
            variant="h6"
            sx={{ color: theme.palette.filterPanel.textPrimary }}
          >
            Filters
          </Typography>
          <IconButton
            onClick={onClose}
            size="small"
            sx={{ color: theme.palette.filterPanel.textPrimary }}
          >
            <CloseIcon />
          </IconButton>
        </Box>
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
    </Drawer>
  );
}
