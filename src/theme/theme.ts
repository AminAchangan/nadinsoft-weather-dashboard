import { createTheme } from "@mui/material/styles";
import { createContext } from "react";

export type AppColorMode = "light" | "dark";

export const ColorModeContext = createContext<{
  mode: AppColorMode;
  setMode: (mode: AppColorMode) => void;
  toggleMode: () => void;
}>({ mode: "light", setMode: () => {}, toggleMode: () => {} });

const theme = (mode: AppColorMode) =>
  createTheme({
    palette: {
      mode,
      ...(mode === "light"
        ? {
            primary: {
              main: "#1976D2",
              light: "#64B5F6",
              dark: "#1565C0",
              contrastText: "#fff",
            },
            secondary: {
              main: "#FF9800",
              light: "#FFB74D",
              dark: "#EF6C00",
              contrastText: "#000",
            },
            error: {
              main: "#E53935",
              light: "#EF9A9A",
              dark: "#B71C1C",
              contrastText: "#fff",
            },
            warning: {
              main: "#FB8C00",
              light: "#FFD180",
              dark: "#E65100",
              contrastText: "#000",
            },
            info: {
              main: "#2196F3",
              light: "#90CAF9",
              dark: "#1565C0",
              contrastText: "#fff",
            },
            success: {
              main: "#4CAF50",
              light: "#A5D6A7",
              dark: "#2E7D32",
              contrastText: "#fff",
            },
            background: { default: "#F3FAFE", paper: "#ffffff" },
            text: { primary: "#003464", secondary: "#3D4852" },
          }
        : {
            primary: {
              main: "#009CD8",
              light: "#57C0E9",
              dark: "#0F6FA6",
              contrastText: "#fff",
            },
            secondary: {
              main: "#FF9100",
              light: "#FFAB40",
              dark: "#FF6D00",
              contrastText: "#000",
            },
            error: {
              main: "#FF1744",
              light: "#FF5252",
              dark: "#D50000",
              contrastText: "#fff",
            },
            warning: {
              main: "#FFA726",
              light: "#FFE0B2",
              dark: "#E65100",
              contrastText: "#000",
            },
            info: {
              main: "#448AFF",
              light: "#82B1FF",
              dark: "#2962FF",
              contrastText: "#fff",
            },
            success: {
              main: "#00E676",
              light: "#69F0AE",
              dark: "#00C853",
              contrastText: "#000",
            },
            background: { default: "#151D32", paper: "#292F45" },
            text: { primary: "#F3F4F7", secondary: "#FFFFFF" },
          }),
    },
    components: {
      MuiPaper: {
        styleOverrides: { root: { backgroundImage: "none !important" } },
      },
      MuiAppBar: {
        styleOverrides: { root: { backgroundImage: "none !important" } },
      },
    },
    typography: {
      fontFamily: "IRANYekan, Roboto, Arial, sans-serif",
    },
    shape: { borderRadius: 12 },
  });

export const lightTheme = theme("light");
export const darkTheme = theme("dark");

export default theme;
