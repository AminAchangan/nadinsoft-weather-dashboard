# Nadinsoft Weather Dashboard

A React + TypeScript + Vite weather dashboard built with Material UI, Axios, i18n, and theme switching.

---

## Features

- Login / Logout flow (name-based)
- Dashboard UI matching Figma layout
- City search with autocomplete
- Weather data from OpenWeather (Axios)
- i18n (English/Persian) with runtime toggle
- Light/Dark mode with persistence
- Responsive layout (MUI + CSS Grid)

---

## Project Structure

```
src/
  assets/
    fonts/
  components/
    Header/
      Header.tsx
      CitySearch.tsx
      Header.types.ts
      ModalMenu.tsx
      SettingsButton.tsx
    Footer/
      Footer.tsx
  Hooks/
    useWeatherDate.ts
  i18n/
    config.ts
    en.json
    fa.json
  pages/
    Dashboard/
      CurrentWeather/
        CurrentWeatherCard.tsx
      Forecast/
        ForecastCard.tsx
      MonthlyChart/
        MonthlyChartCard.tsx
      index.tsx
      types.ts
    Login/
      Login.tsx
  services/
    weatherService.ts
  theme/
    theme.ts
  utils/
    getWeatherIcon.tsx
    i18Helpers.tsx
    weather.ts
  main.tsx
  App.tsx
  Root.tsx
  index.css
  
```

- **components/** → Reusable UI components
- **pages/** → Main screens (Login, Dashboard)
- **services/** → API calls (weatherService)
- **i18n/** → Internationalization config and translation files
- **assets/** → Fonts, images, and icons
- **types/** → TypeScript type definitions
- **theme.ts** → Material UI theme and color mode context
- **main.tsx / App.tsx** → App entry point and router

---

## Setup Instructions

1. **Install dependencies:**

```bash
npm install
```

2. **Configure environment variables:**

- Create a `.env` file and add your OpenWeather API key:

```
VITE_OPENWEATHER_API_KEY=YOUR_KEY
```

3. **Run development server:**

```bash
npm run dev
```

4. **Build for production and preview:**

```bash
npm run build && npm run preview
```

---

## Notes

- Mode and language preferences are persisted in `localStorage`.
- Language toggle updates document direction (RTL for Persian).
- Weather icons are loaded from the OpenWeather icon CDN.

---

## License

MIT
