import { useContext } from "react";

import { LocationContext } from "../contexts/LocationContext";

export function useLocations() {
  const context = useContext(LocationContext);

  if (!context) {
    throw new Error("useLocations must be used inside a LocationProvider");
  }

  return context;
}
