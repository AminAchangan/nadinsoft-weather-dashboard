import axios from "axios";

const API_KEY = import.meta.env.VITE_OPENWEATHER_API_KEY as string | undefined;
const BASE_URL = "https://api.openweathermap.org/data/2.5/";

function ensureKey(): void {
  if (!API_KEY || API_KEY === "YOUR_OPENWEATHER_KEY") {
    throw new Error(
      "OpenWeather API key is missing. Define VITE_OPENWEATHER_API_KEY in .env"
    );
  }
}

export const getCurrentWeather = async (city: string) => {
  ensureKey();
  const { data } = await axios.get(`${BASE_URL}weather`, {
    params: { q: city, units: "metric", appid: API_KEY },
  });
  return data;
};

export const getForecast = async (city: string) => {
  ensureKey();
  const { data } = await axios.get(`${BASE_URL}forecast`, {
    params: { q: city, units: "metric", appid: API_KEY },
  });
  return data;
};
