import "@fontsource/jetbrains-mono/300.css";
import "@fontsource/jetbrains-mono/400.css";
import "@fontsource/jetbrains-mono/500.css";
import "@fontsource/space-mono/700.css";
import { createTheme } from "@mui/material";

export const theme = createTheme({
  colorSchemes: {
    light: {
      palette: {
        primary: {
          main: "#4285F4",
        },
        secondary: {
          main: "#EA4335",
        },
        background: {
          default: "#fafafa",
          paper: "#ffffff",
        },
      },
    },
  },
  typography: {
    fontFamily: '"JetBrains Mono", monospace',
    h1: {
      fontFamily: '"Space Mono", monospace',
      fontWeight: 700,
      letterSpacing: "-0.02em",
    },
    h5: {
      fontWeight: 300,
      letterSpacing: "0.01em",
    },
    body1: {
      fontWeight: 500,
    },
    caption: {
      fontWeight: 400,
    },
  },
  shape: {
    borderRadius: 12,
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          textTransform: "none",
          justifyContent: "flex-start",
          padding: "16px 24px",
        },
      },
    },
  },
});
