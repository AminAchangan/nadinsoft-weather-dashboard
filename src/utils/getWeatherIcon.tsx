import { Avatar } from "@mui/material";
import type { SxProps, Theme } from "@mui/material/styles";

interface WeatherIconProps {
  status: string;
  sx?: SxProps<Theme>;
}

export default function WeatherIcon({ status, sx }: WeatherIconProps) {
  const getWeatherIcon = (status: string) => {
    switch (status) {
      case "Clouds":
        return "/icons/clouds.png";
      case "Clear":
        return "/icons/clear.png";
      case "Rain":
        return "/icons/rain.png";
      case "Snow":
        return "/icons/snow.png";
      default:
        return "/icons/default.png";
    }
  };

  return (
    <Avatar
      src={getWeatherIcon(status)}
      sx={{
        width: 155,
        height: 100,
        "& img": { objectFit: "contain" },
        ...sx,
      }}
      variant="square"
    />
  );
}
