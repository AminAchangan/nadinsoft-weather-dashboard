import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import {
  Box,
  Button,
  Container,
  Paper,
  TextField,
  Typography,
  MenuItem,
  Select,
  FormControl,
  InputLabel,
  useTheme,
} from "@mui/material";
import { useTranslation } from "react-i18next";

const Login: React.FC = () => {
  const [name, setName] = useState("");
  const [dir, setDir] = useState<"rtl" | "ltr">("rtl");
  const navigate = useNavigate();
  const { t, i18n } = useTranslation();
  const theme = useTheme();

  useEffect(() => {
    setDir(i18n.language === "fa" ? "ltr" : "rtl");
  }, [i18n.language]);

  const handleLogin = () => {
    if (name.trim()) {
      localStorage.setItem("username", name);
      navigate("/dashboard");
    }
  };

  const handleLanguageChange = (lang: string) => {
    i18n.changeLanguage(lang);
    localStorage.setItem("language", lang);
  };

  return (
    <Container
      maxWidth="lg"
      sx={{
        direction: dir,
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        px: 2,
      }}
    >
      <Paper
        sx={{
          borderRadius: "8px",
          overflow: "hidden",
          display: "flex",
          flexDirection: { xs: "column", md: "row" },
          maxHeight: 560,
          maxWidth: 960,
          width: "100%",
          boxShadow: "0px 4px 8px 0px rgba(0, 0, 0, 0.25)",
        }}
      >
        {/* Left side image */}
        <Box
          sx={{
            flex: 1,
            backgroundColor: "background.paper",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            p: 0,
            height: "100%",
            minHeight: { xs: 200, md: "auto" },
          }}
        >
          <img
            src={
              theme.palette.mode === "dark"
                ? "/banner-dark.jpeg"
                : "/banner.jpeg"
            }
            alt="illustration"
            style={{ width: "100%", height: 560, objectFit: "cover" }}
          />
        </Box>

        {/* Right side login form */}
        <Box
          sx={{
            flex: 1,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            backgroundColor: "background.Neutral",
            px: "26px",
          }}
        >
          <Box
            sx={{
              width: 386,
              height: 355,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <Typography
              variant="h5"
              fontWeight="900"
              textAlign="center"
              sx={{ userSelect: "none", mb: "32px" }}
            >
              {t("login")}
            </Typography>

            <TextField
              label={t("enterName")}
              placeholder={t("enterName")}
              value={name}
              onChange={(e) => setName(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  e.preventDefault();
                  handleLogin();
                }
              }}
              fullWidth
              size="medium"
              InputProps={{
                sx: {
                  borderRadius: "4px",
                  fontFamily: "IRANYekan",
                  textAlign: i18n.language === "fa" ? "right" : "left",
                  "& input::placeholder": {
                    textAlign: i18n.language === "fa" ? "right" : "left",
                  },
                },
              }}
              InputLabelProps={{
                sx: {
                  fontFamily: "IRANYekan",
                  textAlign: i18n.language === "fa" ? "right" : "left",
                },
              }}
            />

            <Button
              variant="contained"
              size="large"
              onClick={handleLogin}
              fullWidth
              sx={{
                px: "22px",
                py: "8px",
                mt: "200px",
                borderRadius: "4px",
                backgroundColor: "#2196F3",
                color: "primary.contrastText",
              }}
            >
              {t("login")}
            </Button>
          </Box>
        </Box>
      </Paper>

      {/* Language selector */}
      <FormControl sx={{ minWidth: 220, mt: 5 }} dir={dir}>
        <InputLabel
          id="language-select-label"
          sx={{
            fontSize: 12,
            textAlign: i18n.language === "fa" ? "right" : "left",
            width: "100%",
            ml: 0,
            mr: 0,
            transform: "translate(0,0)",
          }}
        >
          {t("language")}
        </InputLabel>
        <Select
          labelId="language-select-label"
          value={i18n.language}
          onChange={(e) => handleLanguageChange(e.target.value)}
          size="small"
          variant="standard"
          sx={{
            border: "none",
            textAlign: i18n.language === "fa" ? "right" : "left",
          }}
          label={t("language")}
        >
          <MenuItem value="en">{t("english")}</MenuItem>
          <MenuItem value="fa">{t("persian")}</MenuItem>
        </Select>
      </FormControl>
    </Container>
  );
};

export default Login;
