import { Autocomplete, TextField } from "@mui/material";
import { useState } from "react";
import debounce from "lodash.debounce";
import axios from "axios";

interface CitySearchProps {
  city: string;
  onCityChange: (city: string) => void;
  apiKey?: string;
}

export default function CitySearch({
  city,
  onCityChange,
  apiKey,
}: CitySearchProps) {
  const [inputValue, setInputValue] = useState(city);
  const [cities, setCities] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);

  const popularCities = ["London", "Berlin", "Paris", "New York", "Tokyo"];

  const fetchCities = debounce(async (query: string) => {
    if (!query || query.length < 2) {
      setCities(city ? [city, ...popularCities] : popularCities);
      return;
    }
    setLoading(true);
    try {
      let results: string[] = [];
      if (apiKey) {
        const res = await axios.get(
          "https://api.openweathermap.org/geo/1.0/direct",
          {
            params: { q: query, limit: 8, appid: apiKey },
          }
        );
        results = res.data.map((r: any) =>
          [r.name, r.state, r.country].filter(Boolean).join(", ")
        );
      } else {
        const res = await axios.get(
          "https://geocoding-api.open-meteo.com/v1/search",
          {
            params: { name: query, count: 8, language: "en" },
          }
        );
        results =
          res.data?.results.map((r: any) =>
            [r.name, r.admin1, r.country].filter(Boolean).join(", ")
          ) || [];
      }
      setCities(Array.from(new Set([...popularCities, ...results])));
    } catch {
      setCities(city ? [city, ...popularCities] : popularCities);
    } finally {
      setLoading(false);
    }
  }, 800);

  return (
    <Autocomplete
      options={cities}
      value={city}
      inputValue={inputValue}
      loading={loading}
      getOptionLabel={(option) => option}
      isOptionEqualToValue={(option, value) => option === value}
      onInputChange={(_, value, reason) => {
        setInputValue(value);
        if (reason === "input") fetchCities(value);
      }}
      onChange={(_, newValue) => {
        if (typeof newValue === "string") {
          onCityChange(newValue.split(",")[0]);
          setInputValue(newValue);
        }
      }}
      renderInput={(params) => (
        <TextField
          {...params}
          label="Search your location"
          size="small"
          sx={{ minWidth: 295 }}
        />
      )}
      freeSolo
    />
  );
}
