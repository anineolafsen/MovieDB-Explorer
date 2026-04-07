import { createTheme, responsiveFontSizes } from "@mui/material/styles";

let base = createTheme({
  palette: {
    mode: "dark",
    primary: { main: "#33726C", contrastText: "#FFFFFF" },
    secondary: { main: "#10B981", contrastText: "#06201C" },
    background: { default: "#071E1C", paper: "#081918" },
    filterPanel: {
      background: "#0F2B29",
      innerBackground: "#132F2E",
      accordionBackground: "#163033",
      textPrimary: "#E6F8F7",
      mutedText: "rgba(230,248,247,0.88)",
      border: "rgba(51,114,108,0.22)",
    },
  },
});

const darkTheme = responsiveFontSizes(base);
export default darkTheme;
