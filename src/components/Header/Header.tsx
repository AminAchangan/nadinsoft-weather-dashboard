import { AppBar, Toolbar, Typography, Box, useTheme } from "@mui/material";
import { useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import i18n from "i18next";
import { ColorModeContext } from "../../theme/theme";
import ModalMenu from "./ModalMenu";
import CitySearch from "./CitySearch";
import SettingsButton from "./SettingsButton";
import type { HeaderProps } from "./Header.types";

const OPENWEATHER_KEY = import.meta.env.VITE_OPENWEATHER_API_KEY as
  | string
  | undefined;

export default function Header({ city, onCityChange }: HeaderProps) {
  const theme = useTheme();
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const open = Boolean(anchorEl);
  const navigate = useNavigate();
  const { mode, setMode } = useContext(ColorModeContext);
  const currentLang = i18n.language || "en";
  const isLight = mode === "light";

  const handleClick = (event: React.MouseEvent<HTMLButtonElement>) =>
    setAnchorEl(event.currentTarget);
  const handleClose = () => setAnchorEl(null);
  const handleExit = () => navigate("/login");
  const handleSetLang = async (lng: "en" | "fa") => {
    await i18n.changeLanguage(lng);
    document.documentElement.dir = lng === "fa" ? "rtl" : "ltr";
    document.documentElement.lang = lng;
  };

  return (
    <>
      <AppBar
        position="fixed"
        sx={{
          backgroundColor: mode === "light" ? "#F3FAFE" : "#151D33",
          color: "text.primary",
          height: "80px",
          justifyContent: "center",
          boxShadow:
            theme.palette.mode === "dark"
              ? "0px 4px 10px 0px #A6A5A526"
              : "0px 4px 10px 0px #00000026",
          p: "12px",
        }}
      >
        <Toolbar sx={{ display: "flex", justifyContent: "space-between" }}>
          <Box sx={{ display: "flex", alignItems: "center", gap: "8px" }}>
            <img src="/logo.png" alt="logo" style={{ width: 56, height: 56 }} />
            <Typography variant="h6" fontWeight={400} fontSize="12px">
              Weather Dashboard
            </Typography>
          </Box>

          <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
            <CitySearch
              city={city}
              onCityChange={onCityChange}
              apiKey={OPENWEATHER_KEY}
            />
            <SettingsButton onClick={handleClick} />
          </Box>
        </Toolbar>
      </AppBar>

      <Toolbar />

      <ModalMenu
        anchorEl={anchorEl}
        open={open}
        handleClose={handleClose}
        setMode={setMode}
        isLight={isLight}
        handleSetLang={handleSetLang}
        currentLang={currentLang}
        handleExit={handleExit}
      />
    </>
  );
}
