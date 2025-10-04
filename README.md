# Nadinsoft Weather Dashboard

A React + TypeScript + Vite weather dashboard built with Material UI, Axios, i18n, and theme switching.

## Features
- Login / Logout flow (name-based)
- Dashboard UI matching Figma layout
- City search with autocomplete
- Weather data from OpenWeather (Axios)
- i18n (English/Persian) with runtime toggle
- Light/Dark mode with persistence
- Responsive layout (MUI + CSS Grid)

## Project Structure
```
src/
  components/
    Header.tsx
    Footer.tsx
  pages/
    Login.tsx
    Dashboard.tsx
  services/
    weatherService.ts
  i18n/
    config.ts
    en.json
    fa.json
  assets/
  types/
  theme.ts
  main.tsx
  App.tsx
```

## Setup
1. Install dependencies:
```bash
npm install
```
2. Configure environment:
- Create a `.env` file based on `.env.example` and set your OpenWeather API key.
```
VITE_OPENWEATHER_API_KEY=YOUR_KEY
```
3. Run dev server:
```bash
npm run dev
```
4. Production build:
```bash
npm run build && npm run preview
```

## Notes
- Mode and language are persisted to localStorage.
- Language toggle updates document direction (RTL for fa).
- Weather icons use OpenWeather icon CDN.

## License
MIT
