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

  /*
   * New SchoolFix location relationship.
   *
   * This points to a FacilityLocation record such as:
   * Main Campus → School → Room 204
   */
  locationId?: string;

  /*
   * Legacy location fields.
   *
   * We are intentionally keeping these for now so existing
   * assets, requests, work orders, and sample data continue
   * working while we migrate to locationId.
   */
  campus: string;
  building: string;
  room?: string;

  installDate?: string;

  status: AssetStatus;
  condition: AssetCondition;

  notes?: string;

  createdAt: string;
}
