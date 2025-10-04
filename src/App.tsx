import { Suspense, lazy } from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import i18n from "./i18n/config";

const savedLang = localStorage.getItem("i18nextLng");
if (savedLang) i18n.changeLanguage(savedLang);

const Dashboard = lazy(() => import("./pages/Dashboard"));
const Login = lazy(() => import("./pages/Login/Login"));

const Loader = () => (
  <div
    style={{
      width: "100vw",
      height: "100vh",
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      fontSize: 18,
    }}
  >
    Loading...
  </div>
);

export default function App() {
  return (
    <Suspense fallback={<Loader />}>
      <Routes>
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/login" element={<Login />} />
        <Route path="/" element={<Navigate to="/login" replace />} />
      </Routes>
    </Suspense>
  );
}
