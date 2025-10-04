export function getWeatherIcon(iconUrl: string) {
  const iconCodeMatch = iconUrl.match(/\/([0-9]{2}[dn])@2x\.png$/);
  const iconCode = iconCodeMatch ? iconCodeMatch[1] : "";
  switch (iconCode) {
    case "01d":
    case "01n":
      return "/icons/clear.png";
    case "02d":
    case "02n":
      return "/icons/few_clouds.png";
    case "03d":
    case "03n":
    case "04d":
    case "04n":
      return "/icons/clouds.png";
    case "09d":
    case "09n":
    case "10d":
    case "10n":
      return "/icons/rain.png";
    case "11d":
    case "11n":
      return "/icons/storm.png";
    case "13d":
    case "13n":
      return "/icons/snow.png";
    case "50d":
    case "50n":
      return "/icons/mist.png";
    default:
      return "/icons/few_clouds.png";
  }
}
