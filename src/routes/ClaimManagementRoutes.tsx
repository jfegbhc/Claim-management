import { Routes,Route, Navigate } from "react-router"
import { MainPage } from "../pages/claim-management"


export const ClaimManagementRoutes = () => {
  return (
    <Routes>
      <Route path="main" element={<MainPage />} />

      <Route path="/*" element={<Navigate to="/main" />} />
    </Routes>
  );
}
