import { createTheme, responsiveFontSizes } from "@mui/material/styles";

let base = createTheme({
  palette: {
    mode: "light",
    primary: { main: "#33726C", contrastText: "#FFFFFF" },
    secondary: { main: "#10B981", contrastText: "#06201C" },
    background: { default: "#F8FAFC", paper: "#FFFFFF" },
    filterPanel: {
      background: "#DCF1F0",
      innerBackground: "#EDE9FE",
      accordionBackground: "#BAB3C9B5",
      textPrimary: "#072322",
      mutedText: "rgba(7,35,34,0.85)",
      border: "rgba(51,114,108,0.18)",
    },
  },
});

const theme = responsiveFontSizes(base);
export default theme;
