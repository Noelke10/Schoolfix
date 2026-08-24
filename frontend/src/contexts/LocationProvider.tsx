import { useEffect, useState, type ReactNode } from "react";

import { sampleLocations } from "../data/sampleLocations";
import type { FacilityLocation } from "../types/location";
import { LocationContext } from "./LocationContext";

type LocationProviderProps = {
  children: ReactNode;
};

const STORAGE_KEY = "schoolfix-locations";

export function LocationProvider({ children }: LocationProviderProps) {
  const [locations, setLocations] = useState<FacilityLocation[]>(() => {
    const savedLocations = localStorage.getItem(STORAGE_KEY);

    if (!savedLocations) {
      return sampleLocations;
    }

    try {
      return JSON.parse(savedLocations) as FacilityLocation[];
    } catch {
      return sampleLocations;
    }
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(locations));
  }, [locations]);

  function addLocation(location: FacilityLocation) {
    setLocations((current) => [location, ...current]);
  }

  function updateLocation(updatedLocation: FacilityLocation) {
    setLocations((current) =>
      current.map((location) =>
        location.id === updatedLocation.id ? updatedLocation : location,
      ),
    );
  }

  function deleteLocation(locationId: string) {
    const childIds = new Set<string>();

    function collectChildren(parentId: string) {
      locations
        .filter((location) => location.parentId === parentId)
        .forEach((child) => {
          childIds.add(child.id);
          collectChildren(child.id);
        });
    }

    collectChildren(locationId);

    setLocations((current) =>
      current.filter(
        (location) => location.id !== locationId && !childIds.has(location.id),
      ),
    );
  }

  function getLocationById(locationId: string) {
    return locations.find((location) => location.id === locationId);
  }

  function getChildLocations(parentId: string) {
    return locations.filter((location) => location.parentId === parentId);
  }

  function getLocationPath(locationId: string) {
    const path: FacilityLocation[] = [];

    let currentLocation = getLocationById(locationId);

    while (currentLocation) {
      path.unshift(currentLocation);

      currentLocation = currentLocation.parentId
        ? getLocationById(currentLocation.parentId)
        : undefined;
    }

    return path;
  }

  return (
    <LocationContext.Provider
      value={{
        locations,
        addLocation,
        updateLocation,
        deleteLocation,
        getLocationById,
        getChildLocations,
        getLocationPath,
      }}
    >
      {children}
    </LocationContext.Provider>
  );
}
