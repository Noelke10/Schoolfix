import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";

import App from "./App";
import "./index.css";

import { AssetProvider } from "./contexts/AssetProvider";
import AuthProvider from "./contexts/AuthProvider";
import { LocationProvider } from "./contexts/LocationProvider";
import { PMProvider } from "./contexts/PMProvider";
import { RequestProvider } from "./contexts/RequestProvider";
import { WorkOrderProvider } from "./contexts/WorkOrderProvider";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <BrowserRouter>
      <AuthProvider>
        <RequestProvider>
          <AssetProvider>
            <LocationProvider>
              <PMProvider>
                <WorkOrderProvider>
                  <App />
                </WorkOrderProvider>
              </PMProvider>
            </LocationProvider>
          </AssetProvider>
        </RequestProvider>
      </AuthProvider>
    </BrowserRouter>
  </StrictMode>,
);
