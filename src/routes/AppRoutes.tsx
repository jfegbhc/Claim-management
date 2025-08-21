import { Route, Routes } from "react-router";

import PrivateRoutes from "./PrivateRoutes";
import PublicRoutes from "./PublicRoutes";
import { useAuth0 } from "@auth0/auth0-react";

export default function AppRoutes() {
  const { isAuthenticated, user, isLoading } = useAuth0();

  if (isLoading) {
    return <div>Cargando sesión...</div>;
  }

  return (
    <Routes>
      {isAuthenticated ? (
        <Route path="/*" element={<PrivateRoutes />} />
      ) : (
        <Route path="/*" element={<PublicRoutes />} />
      )}
    </Routes>
  );
}
