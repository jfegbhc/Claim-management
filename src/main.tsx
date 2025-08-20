import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { ClaimApp } from "./ClaimApp";
import "./styles/index.css";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <ClaimApp />
  </StrictMode>
);
