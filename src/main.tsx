import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { ClaimApp } from './ClaimApp'
import { BrowserRouter } from 'react-router'

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <BrowserRouter>
      <ClaimApp />
    </BrowserRouter>
  </StrictMode>
);
