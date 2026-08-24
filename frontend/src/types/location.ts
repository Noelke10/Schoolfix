export type LocationType = "Campus" | "Building" | "Room" | "Area";

export interface FacilityLocation {
  id: string;
  name: string;
  type: LocationType;

  parentId?: string;

  description?: string;

  isActive: boolean;

  createdAt: string;
}
