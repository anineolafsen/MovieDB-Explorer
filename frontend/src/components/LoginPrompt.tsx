import { Box, Paper, Typography, Button, Stack } from "@mui/material";
import { useNavigate } from "react-router-dom";
import LockIcon from "@mui/icons-material/Lock";
import LoginIcon from "@mui/icons-material/Login";
import PersonAddIcon from "@mui/icons-material/PersonAdd";

interface LoginPromptProps {
  message?: string;
  title?: string;
}

export default function LoginPrompt({
  message = "You need to be logged in to access this feature",
  title = "Authentication Required",
}: LoginPromptProps) {
  const navigate = useNavigate();

  return (
    <Box
      sx={{
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        minHeight: "400px",
        p: 3,
      }}
    >
      <Paper
        elevation={3}
        sx={{
          p: 4,
          maxWidth: "500px",
          width: "100%",
          textAlign: "center",
          borderRadius: 2,
        }}
      >
        <Stack spacing={3} alignItems="center">
          <Box
            sx={{
              width: 80,
              height: 80,
              borderRadius: "50%",
              bgcolor: "primary.light",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <LockIcon sx={{ fontSize: 40, color: "primary.main" }} />
          </Box>

          <Box>
            <Typography variant="h5" component="h2" gutterBottom>
              {title}
            </Typography>
            <Typography variant="body1" color="text.secondary">
              {message}
            </Typography>
          </Box>

          <Stack direction="row" spacing={2} sx={{ pt: 2, width: "100%" }}>
            <Button
              variant="contained"
              fullWidth
              startIcon={<LoginIcon />}
              onClick={() => navigate("/login")}
              size="large"
            >
              Sign In
            </Button>
            <Button
              variant="outlined"
              fullWidth
              startIcon={<PersonAddIcon />}
              onClick={() => navigate("/register")}
              size="large"
            >
              Sign Up
            </Button>
          </Stack>
        </Stack>
      </Paper>
    </Box>
  );
}
