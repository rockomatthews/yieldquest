import { createTheme } from "@mui/material/styles";

export const muiTheme = createTheme({
  cssVariables: true,
  colorSchemes: {
    light: {
      palette: {
        primary: { main: "#6d28d9" },
        secondary: { main: "#06b6d4" },
        background: { default: "#ffffff" },
      },
    },
    dark: {
      palette: {
        primary: { main: "#8b5cf6" },
        secondary: { main: "#22d3ee" },
        background: { default: "#0a0a0a" },
        mode: "dark",
      },
    },
  },
  typography: {
    fontFamily: "Roboto Variable, system-ui, Arial, sans-serif",
  },
  shape: {
    borderRadius: 12,
  },
});


