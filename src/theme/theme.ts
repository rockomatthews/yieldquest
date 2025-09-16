import { createTheme } from "@mui/material/styles";

export const muiTheme = createTheme({
  cssVariables: true,
  defaultColorScheme: "dark",
  colorSchemes: {
    light: {
      palette: {
        primary: { main: "#7b2cbf" },
        secondary: { main: "#00e5ff" },
        background: { default: "#0b0f19", paper: "#101624" },
        text: { primary: "#e6f1ff", secondary: "#9fb3c8" },
      },
    },
    dark: {
      palette: {
        mode: "dark",
        primary: { main: "#9d4edd" },
        secondary: { main: "#00e5ff" },
        success: { main: "#39ff14" },
        warning: { main: "#ffd60a" },
        background: { default: "#0b0f19", paper: "#101624" },
        divider: "#22314b",
      },
    },
  },
  typography: {
    fontFamily: "Roboto Variable, system-ui, Arial, sans-serif",
  },
  shape: {
    borderRadius: 12,
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          textTransform: "none",
          boxShadow: "0 0 0 0 rgba(0,0,0,0)",
        },
      },
    },
    MuiAppBar: {
      styleOverrides: {
        root: {
          backgroundImage: "linear-gradient(90deg, #0b0f19 0%, #131a2a 100%)",
        },
      },
    },
  },
});


