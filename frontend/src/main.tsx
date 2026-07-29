import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";

import App from "./App";
import "./index.css";

import AuthProvider from "./contexts/AuthProvider";
import { RequestProvider } from "./contexts/RequestProvider";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <BrowserRouter>
      <AuthProvider>
        <RequestProvider>
          <App />
        </RequestProvider>
      </AuthProvider>
    </BrowserRouter>
  </StrictMode>,
);
