import { useContext } from "react";

import { PMContext } from "../contexts/PMContext";

export function usePM() {
  const context = useContext(PMContext);

  if (!context) {
    throw new Error("usePM must be used inside a PMProvider");
  }

  return context;
}
