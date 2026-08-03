import { createContext } from "react";
import type { Asset } from "../types/asset";

export type AssetContextType = {
  assets: Asset[];
  addAsset: (asset: Asset) => void;
  updateAsset: (asset: Asset) => void;
  deleteAsset: (assetId: string) => void;
  getAssetById: (assetId: string) => Asset | undefined;
};

export const AssetContext = createContext<AssetContextType | undefined>(
  undefined,
);
