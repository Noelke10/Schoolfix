import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.tsx";
import { RequestProvider } from "./contexts/RequestProvider";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <RequestProvider>
      <App />
    </RequestProvider>
  </StrictMode>,
);
