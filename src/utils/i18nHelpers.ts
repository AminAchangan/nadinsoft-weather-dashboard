import type { TFunction } from "i18next";

export function translateDayName(dayName: string, t: TFunction) {
  const dayMap: Record<string, string> = {
    Monday: t("monday"),
    Tuesday: t("tuesday"),
    Wednesday: t("wednesday"),
    Thursday: t("thursday"),
    Friday: t("friday"),
    Saturday: t("saturday"),
    Sunday: t("sunday"),
    Mon: t("monday"),
    Tue: t("tuesday"),
    Wed: t("wednesday"),
    Thu: t("thursday"),
    Fri: t("friday"),
    Sat: t("saturday"),
    Sun: t("sunday"),
  };
  return dayMap[dayName] || dayName;
}
