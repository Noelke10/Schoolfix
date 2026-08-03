import { useEffect, useState, type ReactNode } from "react";

import { sampleAssets } from "../data/sampleAssets";
import type { Asset } from "../types/asset";
import { AssetContext } from "./AssetContext";

type AssetProviderProps = {
  children: ReactNode;
};

const STORAGE_KEY = "schoolfix-assets";

export function AssetProvider({ children }: AssetProviderProps) {
  const [assets, setAssets] = useState<Asset[]>(() => {
    const savedAssets = localStorage.getItem(STORAGE_KEY);

    if (!savedAssets) {
      return sampleAssets;
    }

    try {
      return JSON.parse(savedAssets) as Asset[];
    } catch {
      return sampleAssets;
    }
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(assets));
  }, [assets]);

  function addAsset(asset: Asset) {
    setAssets((currentAssets) => [asset, ...currentAssets]);
  }

  function updateAsset(updatedAsset: Asset) {
    setAssets((currentAssets) =>
      currentAssets.map((asset) =>
        asset.id === updatedAsset.id ? updatedAsset : asset,
      ),
    );
  }

  function deleteAsset(assetId: string) {
    setAssets((currentAssets) =>
      currentAssets.filter((asset) => asset.id !== assetId),
    );
  }

  function getAssetById(assetId: string) {
    return assets.find((asset) => asset.id === assetId);
  }

  return (
    <AssetContext.Provider
      value={{
        assets,
        addAsset,
        updateAsset,
        deleteAsset,
        getAssetById,
      }}
    >
      {children}
    </AssetContext.Provider>
  );
}
