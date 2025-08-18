import { BrowserRouter } from "react-router";
import AppRoutes from "./routes/AppRoutes";

export const ClaimApp = () => {
  return (
    <>
      <BrowserRouter>
        <AppRoutes />
      </BrowserRouter>
    </>
  );
};
