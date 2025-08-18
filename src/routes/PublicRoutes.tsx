import { Routes, Route, Navigate } from "react-router";

import { LoginPage } from "../pages/auth/LoginPage";
import { RegisterPage } from "../pages/auth/RegisterPage";
import { Register } from "../pages/auth/Register";

export default function PublicRoutes() {
  return (
    <Routes>
      <Route path="/auth/login" element={<LoginPage />} />
      <Route path="/auth/register2" element={<RegisterPage />} />
      <Route path="/auth/register" element={<Register />} />

      <Route path="/*" element={<Navigate to="/auth/login" replace />} />
    </Routes>
  );
}
