import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { ClaimApp } from "./ClaimApp";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <ClaimApp />
  </StrictMode>
);
