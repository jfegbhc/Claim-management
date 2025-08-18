import { Route, Routes } from "react-router";

import PrivateRoutes from "./PrivateRoutes";
import PublicRoutes from "./PublicRoutes";
import { useAuthStore } from "../store/auth/auth.store";

export default function AppRoutes() {
  const status = useAuthStore((state) => state.authentication);

  return (
    <Routes>
      {status === "authenticated" ? (
        <Route path="/*" element={<PrivateRoutes />} />
      ) : (
        <Route path="/*" element={<PublicRoutes />} />
      )}
    </Routes>
  );
}
