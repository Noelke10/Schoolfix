import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";

import App from "./App";
import "./index.css";

import AuthProvider from "./contexts/AuthProvider";
import { AssetProvider } from "./contexts/AssetProvider";
import { RequestProvider } from "./contexts/RequestProvider";
import { PMProvider } from "./contexts/PMProvider";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <BrowserRouter>
      <AuthProvider>
        <RequestProvider>
          <AssetProvider>
            <PMProvider>
              <App />
            </PMProvider>
          </AssetProvider>
        </RequestProvider>
      </AuthProvider>
    </BrowserRouter>
  </StrictMode>,
);
