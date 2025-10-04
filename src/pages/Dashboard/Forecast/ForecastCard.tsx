import {
  Box,
  Paper,
  Stack,
  CircularProgress,
  Typography,
  useTheme,
  Avatar,
} from "@mui/material";
import { useTranslation } from "react-i18next";
import type { ForecastDay } from "../types";
import { translateDayName } from "../../../utils/i18nHelpers";
import { getWeatherIcon } from "../../../utils/weather";

interface ForecastCardProps {
  loading: boolean;
  forecast: ForecastDay[];
}

export default function ForecastCard({ loading, forecast }: ForecastCardProps) {
  const theme = useTheme();
  const { t, i18n } = useTranslation();

  const extendedForecast =
    forecast.length > 0
      ? Array.from({ length: 13 }, (_, i) => forecast[i % forecast.length])
      : [];

  return (
    <Paper
      sx={{
        gridColumn: "1 / -1",
        pt: "24px",
        pl: "28px",
        pr: "28px",
        mt: "28px",
        borderRadius: "24px",
        boxShadow: "0px 4px 10px 0px #00000026",
        backgroundColor: theme.palette.mode === "light" ? "#E1E9EE" : "#292F45",
        minHeight: 381,
      }}
    >
      <Typography
        variant="h6"
        fontWeight={600}
        mb={4}
        fontSize="24px"
        color="text.primary"
      >
        {t("twoWeeksForecast")}
      </Typography>

      <Stack
        direction="row"
        height="265px"
        sx={{
          overflowX: "auto",
          scrollbarWidth: "none",
          "&::-webkit-scrollbar": { display: "none" },
          px: i18n.language === "fa" ? 0 : 2,
          gap: 2,
        }}
      >
        {loading && forecast.length === 0 && (
          <Stack
            alignItems="center"
            justifyContent="center"
            sx={{ height: 140, width: "100%" }}
          >
            <CircularProgress size={20} />
          </Stack>
        )}

        {!loading &&
          extendedForecast.map((f, idx) => {
            if (!f) return null;
            return (
              <Box
                key={idx}
                sx={{
                  width: 104,
                  borderRadius: "24px",
                  backgroundColor:
                    theme.palette.mode === "light" ? "#CDD9E0" : "#3F4861",
                  p: 2,
                  textAlign: "center",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  justifyContent: "space-around",
                  gap: 1,
                  minWidth: 104,
                  flexShrink: 0,
                }}
              >
                <Typography
                  variant="subtitle2"
                  color="text.primary"
                  fontWeight={600}
                  fontSize="14px"
                  sx={{
                    width: "60px",
                    pb: 1,
                    borderBottom: "2px solid",
                    borderImageSlice: 1,
                    borderImageSource:
                      "linear-gradient(90deg, rgba(54, 54, 54, 0) 0%, #7E7E7E 48.5%, rgba(54, 54, 54, 0) 100%)",
                    display: "inline-block",
                  }}
                >
                  {translateDayName(f.day, t)}
                </Typography>

                <Avatar
                  src={getWeatherIcon(f.icon)}
                  sx={{
                    width: 72,
                    height: 72,
                    "& img": { objectFit: "contain" },
                  }}
                  variant="square"
                />

                <Typography
                  variant="body1"
                  fontWeight={700}
                  color="text.primary"
                >
                  {f.temp}°C
                </Typography>
              </Box>
            );
          })}
      </Stack>
    </Paper>
  );
}
