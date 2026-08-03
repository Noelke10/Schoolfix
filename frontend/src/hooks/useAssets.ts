import { useContext } from "react";

import { AssetContext } from "../contexts/AssetContext";

export function useAssets() {
  const context = useContext(AssetContext);

  if (!context) {
    throw new Error("useAssets must be used inside an AssetProvider");
  }

  return context;
}
