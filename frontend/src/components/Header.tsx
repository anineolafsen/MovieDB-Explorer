import { AppBar, Toolbar, Box, IconButton, Tooltip } from "@mui/material";
import AccountCircleRoundedIcon from "@mui/icons-material/AccountCircleRounded";
import LightModeIcon from "@mui/icons-material/LightMode";
import DarkModeIcon from "@mui/icons-material/DarkMode";
import { Link as RouterLink } from "react-router-dom";
import Logo from "./Logo";
import { useColorMode } from "./ModeToggle";
import { useLandingContext } from "../lib/landingContext";
import { isAuthenticated } from "../lib/auth";

export default function Header() {
  const { name, toggle } = useColorMode();
  const landingContext = useLandingContext();
  const authenticated = isAuthenticated();

  const handleLogoClick = () => {
    landingContext?.onLogoClick();
  };

  return (
    <AppBar
      position="fixed"
      elevation={1}
      sx={{
        top: 0,
        zIndex: (theme) => theme.zIndex.drawer + 2,
        bgcolor: (theme) => theme.palette.background.paper,
        color: (theme) => theme.palette.text.primary,
        borderBottom: (theme) => `1px solid ${theme.palette.divider}`,
      }}
    >
      <Toolbar sx={{ gap: 1 }}>
        <Box>
          <RouterLink to="/" onClick={handleLogoClick}>
            <Logo />
          </RouterLink>
        </Box>

        <Box sx={{ flexGrow: 1 }} />

        {/* Theme toggle*/}
        <Tooltip
          title={
            name === "light" ? "Switch to dark mode" : "Switch to light mode"
          }
        >
          <IconButton
            color="inherit"
            aria-label="Toggle theme"
            onClick={toggle}
            edge="end"
          >
            {name === "light" ? <DarkModeIcon /> : <LightModeIcon />}
          </IconButton>
        </Tooltip>

        {/* Account/Login button */}
        <Tooltip title={authenticated ? "Account" : "Sign In"}>
          <IconButton
            color="inherit"
            aria-label={authenticated ? "Open account" : "Sign in"}
            edge="end"
            component={RouterLink}
            to={authenticated ? "/account" : "/login"}
          >
            <AccountCircleRoundedIcon />
          </IconButton>
        </Tooltip>
      </Toolbar>
    </AppBar>
  );
}
