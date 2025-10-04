import { useEffect, useMemo, useState } from "react";
import { ThemeProvider, CssBaseline } from "@mui/material";
import App from "./App";
import theme, { ColorModeContext, type AppColorMode } from "./theme/theme";
import i18n from "i18next";

const getInitialMode = (): AppColorMode => {
  const saved = localStorage.getItem("mode") as AppColorMode | null;
  return saved === "dark" ? "dark" : "light";
};

export default function Root() {
  const [mode, setMode] = useState<AppColorMode>(getInitialMode());

  useEffect(() => {
    localStorage.setItem("mode", mode);
  }, [mode]);

  useEffect(() => {
    const lng = i18n.language || "en";
    document.documentElement.dir = lng === "fa" ? "rtl" : "ltr";
    document.documentElement.lang = lng;
  }, []);

  const colorMode = useMemo(
    () => ({
      mode,
      setMode,
      toggleMode: () => setMode((m) => (m === "light" ? "dark" : "light")),
    }),
    [mode]
  );

  const muiTheme = useMemo(() => theme(mode), [mode]);

  return (
    <ColorModeContext.Provider value={colorMode}>
      <ThemeProvider theme={muiTheme}>
        <CssBaseline />
        <App />
      </ThemeProvider>
    </ColorModeContext.Provider>
  );
}
