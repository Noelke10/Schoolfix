import { createContext } from "react";

import type { FacilityLocation } from "../types/location";

export type LocationContextType = {
  locations: FacilityLocation[];

  addLocation: (location: FacilityLocation) => void;

  updateLocation: (location: FacilityLocation) => void;

  deleteLocation: (locationId: string) => void;

  getLocationById: (locationId: string) => FacilityLocation | undefined;

  getChildLocations: (parentId: string) => FacilityLocation[];

  getLocationPath: (locationId: string) => FacilityLocation[];
};

export const LocationContext = createContext<LocationContextType | undefined>(
  undefined,
);
