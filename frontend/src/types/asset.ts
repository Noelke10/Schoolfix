export type AssetStatus =
  | "Operational"
  | "Needs Attention"
  | "Out of Service"
  | "Retired";

export type AssetCondition = "Excellent" | "Good" | "Fair" | "Poor";

export type AssetCategory =
  | "HVAC"
  | "Electrical"
  | "Plumbing"
  | "Technology"
  | "Kitchen"
  | "Safety"
  | "Vehicle"
  | "Grounds"
  | "Other";

export interface Asset {
  id: string;
  assetTag: string;
  name: string;
  category: AssetCategory;
  manufacturer?: string;
  model?: string;
  serialNumber?: string;
  campus: string;
  building: string;
  room?: string;
  installDate?: string;
  status: AssetStatus;
  condition: AssetCondition;
  notes?: string;
  createdAt: string;
}
