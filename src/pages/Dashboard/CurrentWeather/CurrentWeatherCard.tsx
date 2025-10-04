import PlaceIcon from "@mui/icons-material/Place";
import WeatherIcon from "../../../utils/getWeatherIcon";
import {
  Box,
  Paper,
  Stack,
  CircularProgress,
  Typography,
  useTheme,
} from "@mui/material";
import { useTranslation } from "react-i18next";
import type { CurrentWeatherCardProps } from "./types";
import { useWeatherDate } from "../../../hooks/useWeatherDate";

export default function CurrentWeatherCard(props: CurrentWeatherCardProps) {
  const { loading, today, forecast, city, now } = props;
  const { t, i18n } = useTranslation();
  const locale = i18n.language === "fa" ? "fa-IR" : "en-US";
  const { weekday, dateStr, timeStr } = useWeatherDate(now, locale);

  const theme = useTheme();
  const backgroundColor = theme.palette.mode === "dark" ? "#292F45" : "#E1E9EE";

  const tempHigh = forecast.length
    ? Math.max(...forecast.map((f) => f.temp))
    : "--";
  const tempLow = forecast.length
    ? Math.min(...forecast.map((f) => f.temp))
    : "--";

  return (
    <Paper
      sx={{
        py: "20px",
        px: "24px",
        borderRadius: "24px",
        boxShadow: "0 8px 20px rgba(0,0,0,0.06), 0 4px 10px 0 rgba(0,0,0,0.15)",
        backgroundColor,
        height: 234,
      }}
    >
      {loading && !today ? (
        <Stack alignItems="center" justifyContent="center" sx={{ height: 180 }}>
          <CircularProgress size={24} />
        </Stack>
      ) : (
        <Stack
          direction="row"
          alignItems="center"
          justifyContent="space-between"
        >
          <Box>
            <Stack
              direction="row"
              columnGap="8px"
              alignItems="center"
              color="#3D4852"
              bgcolor="#CDD9E0"
              height="40px"
              py="10px"
              px="13px"
              borderRadius="25px"
            >
              <PlaceIcon sx={{ width: 20, height: 20 }} />
              <Typography variant="body2" fontSize="16px">
                {city}
              </Typography>
            </Stack>

            <Typography pt="15px" variant="h5" fontSize="32px" fontWeight={500}>
              {weekday}
            </Typography>

            <Stack direction="row" gap="20px">
              <Typography variant="caption" fontSize="14px">
                {dateStr}
              </Typography>
              <Typography variant="caption" fontSize="14px">
                {timeStr}
              </Typography>
            </Stack>

            <Typography
              variant="h4"
              fontSize="40px"
              mt="20px"
              lineHeight="30px"
              fontWeight={700}
            >
              {today?.temp ?? 0}°C
            </Typography>

            <Typography variant="caption" color="text.primary">
              {t("high")}: {tempHigh}° {t("low")}: {tempLow}°
            </Typography>
          </Box>

          <Stack textAlign="right">
            <WeatherIcon
              status={today?.main || forecast[0]?.main || ""}
              sx={{
                "& img": { objectFit: "contain" },
              }}
            />

            <Typography fontWeight={400} fontSize="32px" mt="20px">
              {today?.main || ""}
            </Typography>

            <Typography
              variant="caption"
              fontSize="16px"
              color="text.secondary"
            >
              {t("feelsLike")} {today?.temp ?? 0}
            </Typography>
          </Stack>
        </Stack>
      )}
    </Paper>
  );
}
