import { useMemo } from "react";

export function useWeatherDate(now: Date, locale: string) {
  return useMemo(() => {
    const weekday = now.toLocaleDateString(locale, { weekday: "long" });
    const dateStr = now.toLocaleDateString(locale, {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
    const timeStr = now.toLocaleTimeString(locale, {
      hour: "2-digit",
      minute: "2-digit",
      hour12: true,
    });
    return { weekday, dateStr, timeStr };
  }, [locale, now]);
}
