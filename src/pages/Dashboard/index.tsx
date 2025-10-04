// src/pages/Dashboard/index.tsx
import { useEffect, useMemo, useState, lazy, Suspense } from "react";
import { Box, Container, Alert, CircularProgress } from "@mui/material";
import { useTranslation } from "react-i18next";
import type { ForecastDay } from "./types";

import Header from "../../components/Header/Header";
import Footer from "../../components/Footer/Footer";
import { getCurrentWeather, getForecast } from "../../services/weatherService";

// Lazy load heavy components
const CurrentWeatherCard = lazy(
  () => import("./CurrentWeather/CurrentWeatherCard")
);
const MonthlyChartCard = lazy(() => import("./MonthlyChart/MonthlyChartCard"));
const ForecastCard = lazy(() => import("./Forecast/ForecastCard"));

export default function Dashboard() {
  const { i18n, t } = useTranslation();

  const [city, setCity] = useState<string>("San Francisco");
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string>("");
  const [today, setToday] = useState<{
    temp: number;
    main: string;
    icon?: string;
  } | null>(null);
  const [forecast, setForecast] = useState<ForecastDay[]>([]);
  const [now, setNow] = useState<Date>(new Date());

  // Chart data memoized
  const chartData = useMemo(() => {
    const months =
      i18n.language === "fa"
        ? [
            "farvardin",
            "ordibehesht",
            "khordad",
            "tir",
            "mordad",
            "shahrivar",
            "mehr",
            "aban",
            "azar",
            "dey",
            "bahman",
            "esfand",
          ]
        : [
            "january",
            "february",
            "march",
            "april",
            "may",
            "june",
            "july",
            "august",
            "september",
            "october",
            "november",
            "december",
          ];
    return months.map((month, idx) => ({
      name: t(month),
      temp: 18 + idx * 1.5,
    }));
  }, [t, i18n.language]);

  // Set language from localStorage
  useEffect(() => {
    const savedLang = localStorage.getItem("language");
    if (savedLang && savedLang !== i18n.language) {
      i18n.changeLanguage(savedLang);
    }
  }, [i18n]);

  // Fetch weather data
  useEffect(() => {
    const fetchWeather = async () => {
      setLoading(true);
      setError("");
      try {
        const [w, f] = await Promise.all([
          getCurrentWeather(city),
          getForecast(city),
        ]);
        setToday({
          temp: Math.round(w.main.temp),
          main: w.weather?.[0]?.main || "",
        });

        const byDay = new Map<string, ForecastDay>();
        f.list.forEach((item: any) => {
          const date = new Date(item.dt * 1000);
          const day = date.toLocaleDateString("en-US", { weekday: "short" });
          const hour = date.getHours();
          if (hour === 12 && !byDay.has(day)) {
            const icon = `https://openweathermap.org/img/wn/${
              item.weather?.[0]?.icon || "01d"
            }@2x.png`;
            byDay.set(day, {
              day,
              temp: Math.round(item.main.temp),
              icon,
              weather: item.weather,
            });
          }
        });

        const days: ForecastDay[] = Array.from(byDay.values()).slice(0, 11);
        while (days.length < 11 && days.length > 0)
          days.push(days[days.length - 1]);

        setForecast(days);
      } catch (e: any) {
        const msg =
          e?.response?.status === 401
            ? "API key is invalid or missing."
            : e?.message || "Failed to fetch weather";
        setError(msg);
      } finally {
        setLoading(false);
      }
    };
    fetchWeather();
  }, [city]);

  // Live clock
  useEffect(() => {
    const interval = setInterval(() => setNow(new Date()), 60000);
    return () => clearInterval(interval);
  }, []);

  return (
    <Container maxWidth={false} sx={{ mt: "26px", pb: 16 }}>
      <Header city={city} onCityChange={setCity} />

      {error && (
        <Box sx={{ mt: 2 }}>
          <Alert severity="error">{error}</Alert>
        </Box>
      )}

      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: { xs: "1fr", md: "45% 55%" },
          gap: "36px",
          mt: 2,
        }}
      >
        <Suspense fallback={<CircularProgress />}>
          <CurrentWeatherCard
            city={city}
            today={today}
            forecast={forecast}
            loading={loading}
            now={now}
          />
        </Suspense>
        <Suspense fallback={<CircularProgress />}>
          <MonthlyChartCard chartData={chartData} />
        </Suspense>
      </Box>

      <Box sx={{ mt: 2 }}>
        <Suspense fallback={<CircularProgress />}>
          <ForecastCard forecast={forecast} loading={loading} />
        </Suspense>
      </Box>

      <Footer />
    </Container>
  );
}
