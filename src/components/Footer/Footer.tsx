import { useMemo } from "react";
import { Box, Typography, Stack, useTheme } from "@mui/material";
import EmailOutlinedIcon from "@mui/icons-material/EmailOutlined";
import CalendarTodayOutlinedIcon from "@mui/icons-material/CalendarTodayOutlined";
import { useTranslation } from "react-i18next";

function Footer() {
  const theme = useTheme();
  const { t, i18n } = useTranslation();

  const locale = i18n.language === "fa" ? "fa-IR" : "en-US";

  const { formattedDate, formattedTime } = useMemo(() => {
    const now = new Date();
    return {
      formattedDate: now.toLocaleString(locale, {
        weekday: "long",
        day: "numeric",
        month: "long",
        year: "numeric",
      }),
      formattedTime: now.toLocaleString(locale, {
        hour: "2-digit",
        minute: "2-digit",
        hour12: false,
      }),
    };
  }, [locale]);

  return (
    <Box
      position="absolute"
      top="854px"
      sx={{
        background:
          theme.palette.mode === "light"
            ? "linear-gradient(90deg, #F3FAFE 0%, rgba(204, 221, 221, 0.619608) 51%, #F3FAFE 100%)"
            : "linear-gradient(90deg, #292F45 0%, #3F4861 50.5%, #151D32 98%)",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        px: 4,
        py: 2,
        left: 0,
        right: 0,
        width: "100%",
        height: "106px",
      }}
    >
      {/* Left Side */}
      <Stack direction="row" spacing={2} alignItems="center">
        <img
          src="/footer-icon.png"
          alt="footer icon"
          style={{ width: 50, height: 50 }}
        />
        <Typography variant="body2" fontSize="14px" color="text.primary">
          {t("allRightsReserved")}
        </Typography>
      </Stack>

      {/* Right Side */}
      <Stack direction="row" alignItems="center" color="text.primary">
        <Stack direction="row" alignItems="center" color="text.primary">
          <EmailOutlinedIcon fontSize="small" />
          <Box sx={{ width: 4 }} /> {/* فاصله ثابت بین آیکون و متن */}
          <Typography variant="body2" color="text.primary">
            {t("contactUs", { email: "info@nadin.ir" })}
          </Typography>
        </Stack>
        <Box sx={{ width: 16 }} /> {/* فاصله بین دو Typography */}
        <Stack direction="row" alignItems="center" color="text.primary">
          <CalendarTodayOutlinedIcon fontSize="small" />
          <Box sx={{ width: 4 }} /> {/* فاصله ثابت */}
          <Typography variant="body2" color="text.primary">
            {formattedTime} . {formattedDate}
          </Typography>
        </Stack>
      </Stack>
    </Box>
  );
}

export default Footer;
