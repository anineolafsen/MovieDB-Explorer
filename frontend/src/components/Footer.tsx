import { Box, Typography } from "@mui/material";
import FavoriteIcon from "@mui/icons-material/Favorite";

export default function Footer() {
  return (
    <Box
      component="footer"
      sx={{
        py: 3,
        px: 2,
        mt: "auto",
        textAlign: "center",
        borderTop: (theme) => `1px solid ${theme.palette.divider}`,
        bgcolor: (theme) => theme.palette.background.paper,
      }}
    >
      <Typography variant="body2" color="text.secondary">
        Made with{" "}
        <FavoriteIcon
          sx={{
            fontSize: "1rem",
            verticalAlign: "middle",
            color: "error.main",
          }}
        />{" "}
        by Group 36
      </Typography>
    </Box>
  );
}
