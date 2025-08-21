import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { ClaimApp } from "./ClaimApp";
import "./styles/index.css";
import { Auth0Provider } from "@auth0/auth0-react";

const domain = import.meta.env.VITE_AUTH0_DOMAIN;
const clientId = import.meta.env.VITE_AUTH0_CLIENT_ID;

createRoot(document.getElementById("root")!).render(
  <Auth0Provider
    domain={domain}
    clientId={clientId}
    authorizationParams={{ redirect_uri: window.location.origin }}
    useRefreshTokens={true}
    cacheLocation="localstorage"
  >
    <StrictMode>
      <ClaimApp />
    </StrictMode>
  </Auth0Provider>
);
