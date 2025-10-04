export type ForecastDay = {
  day: string;
  icon: string;
  temp: number;
  main?: string;
};

export interface CurrentWeatherCardProps {
  loading: boolean;
  today: { temp: number; main: string; icon?: string } | null;
  forecast: ForecastDay[];
  city: string;
  now: Date;
}
