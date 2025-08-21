import { Routes, Route, Navigate } from "react-router";

import { Register } from "../pages/auth/Register";
import { Login } from "@/pages/auth/Login";

export default function PublicRoutes() {
  return (
    <Routes>
      <Route path="/auth/login" element={<Login />} />
      <Route path="/auth/register" element={<Register />} />

      <Route path="/*" element={<Navigate to="/auth/login" replace />} />
    </Routes>
  );
}
