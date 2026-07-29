import { StrictMode } from "react";
import { createRoot } from "react-dom/client";

import "./index.css";
import App from "./App";

import { RequestProvider } from "./contexts/RequestProvider";
import AuthProvider from "./contexts/AuthProvider";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <AuthProvider>
      <RequestProvider>
        <App />
      </RequestProvider>
    </AuthProvider>
  </StrictMode>,
);
