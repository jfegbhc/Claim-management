import { Routes, Route, Navigate } from "react-router";
import { Claims } from "../pages/claims-management/Claims";
import { Suspense } from "react";
import { Dashboard } from "../pages/dashboard/Dashboard";
import { Agenda } from "../pages/agenda/Agenda";

export default function PrivateRoutes() {
  return (
    <Routes>
      <Route
        path="/demandas"
        element={
          <Suspense fallback={<h1> Loading... </h1>}>
            <Claims />
          </Suspense>
        }
      />
      <Route
        path="/panel"
        element={
          <Suspense fallback={<h1> Loading... </h1>}>
            <Dashboard />
          </Suspense>
        }
      />
      <Route
        path="/agenda"
        element={
          <Suspense fallback={<h1> Loading... </h1>}>
            <Agenda />
          </Suspense>
        }
      />

      <Route path="/*" element={<Navigate to="/panel" replace />} />
    </Routes>
  );
}
