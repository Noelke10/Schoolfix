import {
  Building2,
  ChevronRight,
  MapPin,
  Plus,
  School,
  Trash2,
} from "lucide-react";
import { useMemo, useState, type FormEvent } from "react";

import { useAssets } from "../hooks/useAssets";
import { useLocations } from "../hooks/useLocations";
import type { FacilityLocation, LocationType } from "../types/location";

function getLocationIcon(type: LocationType) {
  switch (type) {
    case "Campus":
      return School;

    case "Building":
      return Building2;

    case "Room":
    case "Area":
      return MapPin;
  }
}

function Locations() {
  const {
    locations,
    addLocation,
    deleteLocation,
    getChildLocations,
    getLocationById,
  } = useLocations();

  const { assets } = useAssets();

  const [selectedLocationId, setSelectedLocationId] = useState<string | null>(
    null,
  );

  const [name, setName] = useState("");
  const [type, setType] = useState<LocationType>("Building");
  const [parentId, setParentId] = useState("");

  const topLevelLocations = useMemo(
    () => locations.filter((location) => !location.parentId),
    [locations],
  );

  const selectedLocation = selectedLocationId
    ? getLocationById(selectedLocationId)
    : undefined;

  const childLocations = selectedLocation
    ? getChildLocations(selectedLocation.id)
    : [];

  const matchingAssets = selectedLocation
    ? assets.filter((asset) => {
        const searchValues = [asset.campus, asset.building, asset.room];

        return searchValues.some((value) => value === selectedLocation.name);
      })
    : [];

  function handleAddLocation(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!name.trim()) {
      return;
    }

    const newLocation: FacilityLocation = {
      id: crypto.randomUUID(),
      name: name.trim(),
      type,
      parentId: parentId || undefined,
      isActive: true,
      createdAt: new Date().toISOString(),
    };

    addLocation(newLocation);

    setName("");
    setType("Building");
    setParentId("");

    setSelectedLocationId(newLocation.id);
  }

  function handleDeleteLocation(location: FacilityLocation) {
    const confirmed = window.confirm(
      `Delete ${location.name}? Any child locations will also be deleted.`,
    );

    if (!confirmed) {
      return;
    }

    deleteLocation(location.id);

    if (selectedLocationId === location.id) {
      setSelectedLocationId(null);
    }
  }

  return (
    <main>
      <section className="mx-auto max-w-7xl">
        <header className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
          <div>
            <p className="text-sm font-semibold text-blue-700">
              Campus Management
            </p>

            <h1 className="mt-2 text-3xl font-bold text-slate-900">
              Locations
            </h1>

            <p className="mt-2 max-w-2xl text-slate-600">
              Organize campuses, buildings, rooms, and facility areas.
            </p>
          </div>

          <div className="rounded-lg bg-blue-50 px-4 py-3 text-sm text-blue-800">
            {locations.length} locations
          </div>
        </header>

        {/* Metrics */}
        <section className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <article className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
            <School size={21} className="text-blue-700" />

            <p className="mt-3 text-sm text-slate-500">Campuses</p>

            <p className="mt-1 text-3xl font-bold text-slate-900">
              {
                locations.filter((location) => location.type === "Campus")
                  .length
              }
            </p>
          </article>

          <article className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
            <Building2 size={21} className="text-blue-700" />

            <p className="mt-3 text-sm text-slate-500">Buildings</p>

            <p className="mt-1 text-3xl font-bold text-slate-900">
              {
                locations.filter((location) => location.type === "Building")
                  .length
              }
            </p>
          </article>

          <article className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
            <MapPin size={21} className="text-blue-700" />

            <p className="mt-3 text-sm text-slate-500">Rooms / Areas</p>

            <p className="mt-1 text-3xl font-bold text-slate-900">
              {
                locations.filter(
                  (location) =>
                    location.type === "Room" || location.type === "Area",
                ).length
              }
            </p>
          </article>

          <article className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
            <Building2 size={21} className="text-green-700" />

            <p className="mt-3 text-sm text-slate-500">Assets</p>

            <p className="mt-1 text-3xl font-bold text-slate-900">
              {assets.length}
            </p>
          </article>
        </section>

        <section className="mt-8 grid gap-6 xl:grid-cols-3">
          {/* Location tree */}
          <article className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm xl:col-span-2">
            <h2 className="text-lg font-semibold text-slate-900">
              Campus Structure
            </h2>

            <p className="mt-1 text-sm text-slate-500">
              Select a location to view its children and assets.
            </p>

            <div className="mt-5 space-y-4">
              {topLevelLocations.map((campus) => {
                const CampusIcon = getLocationIcon(campus.type);

                const buildings = getChildLocations(campus.id);

                return (
                  <div
                    key={campus.id}
                    className="rounded-xl border border-slate-200"
                  >
                    <button
                      type="button"
                      onClick={() => setSelectedLocationId(campus.id)}
                      className="flex w-full items-center justify-between gap-4 p-4 text-left hover:bg-slate-50"
                    >
                      <div className="flex items-center gap-3">
                        <div className="rounded-lg bg-blue-100 p-2.5 text-blue-700">
                          <CampusIcon size={20} />
                        </div>

                        <div>
                          <p className="font-semibold text-slate-900">
                            {campus.name}
                          </p>

                          <p className="text-sm text-slate-500">Campus</p>
                        </div>
                      </div>

                      <ChevronRight size={19} className="text-slate-400" />
                    </button>

                    {buildings.length > 0 && (
                      <div className="border-t border-slate-100 bg-slate-50/60 p-3">
                        <div className="space-y-2">
                          {buildings.map((building) => {
                            const rooms = getChildLocations(building.id);

                            return (
                              <div key={building.id}>
                                <button
                                  type="button"
                                  onClick={() =>
                                    setSelectedLocationId(building.id)
                                  }
                                  className="flex w-full items-center justify-between rounded-lg px-3 py-3 text-left hover:bg-white"
                                >
                                  <div className="flex items-center gap-3">
                                    <Building2
                                      size={18}
                                      className="text-slate-500"
                                    />

                                    <div>
                                      <p className="font-medium text-slate-900">
                                        {building.name}
                                      </p>

                                      <p className="text-xs text-slate-500">
                                        {rooms.length} child location
                                        {rooms.length === 1 ? "" : "s"}
                                      </p>
                                    </div>
                                  </div>

                                  <ChevronRight
                                    size={17}
                                    className="text-slate-400"
                                  />
                                </button>

                                {rooms.length > 0 && (
                                  <div className="ml-8 border-l border-slate-200 pl-3">
                                    {rooms.map((room) => (
                                      <button
                                        key={room.id}
                                        type="button"
                                        onClick={() =>
                                          setSelectedLocationId(room.id)
                                        }
                                        className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-left text-sm text-slate-600 hover:bg-white hover:text-blue-700"
                                      >
                                        <MapPin size={15} />
                                        {room.name}
                                      </button>
                                    ))}
                                  </div>
                                )}
                              </div>
                            );
                          })}
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </article>

          {/* Add location */}
          <article className="h-fit rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
            <div className="flex items-center gap-3">
              <Plus size={20} className="text-blue-700" />

              <div>
                <h2 className="text-lg font-semibold text-slate-900">
                  Add Location
                </h2>

                <p className="text-sm text-slate-500">
                  Add campus structure without leaving this page.
                </p>
              </div>
            </div>

            <form onSubmit={handleAddLocation} className="mt-5 space-y-4">
              <label className="block">
                <span className="text-sm font-medium text-slate-700">Name</span>

                <input
                  required
                  value={name}
                  onChange={(event) => setName(event.target.value)}
                  placeholder="Elementary Building"
                  className="mt-2 w-full rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
                />
              </label>

              <label className="block">
                <span className="text-sm font-medium text-slate-700">Type</span>

                <select
                  value={type}
                  onChange={(event) =>
                    setType(event.target.value as LocationType)
                  }
                  className="mt-2 w-full rounded-lg border border-slate-300 bg-white px-4 py-3"
                >
                  <option>Campus</option>

                  <option>Building</option>

                  <option>Room</option>

                  <option>Area</option>
                </select>
              </label>

              <label className="block">
                <span className="text-sm font-medium text-slate-700">
                  Parent Location
                </span>

                <select
                  value={parentId}
                  onChange={(event) => setParentId(event.target.value)}
                  className="mt-2 w-full rounded-lg border border-slate-300 bg-white px-4 py-3"
                >
                  <option value="">No parent</option>

                  {locations.map((location) => (
                    <option key={location.id} value={location.id}>
                      {location.name} — {location.type}
                    </option>
                  ))}
                </select>
              </label>

              <button
                type="submit"
                className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-blue-700 px-4 py-3 font-semibold text-white hover:bg-blue-800"
              >
                <Plus size={18} />
                Add Location
              </button>
            </form>
          </article>
        </section>

        {/* Selected location */}
        {selectedLocation && (
          <section className="mt-6 rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wide text-blue-700">
                  {selectedLocation.type}
                </p>

                <h2 className="mt-1 text-2xl font-bold text-slate-900">
                  {selectedLocation.name}
                </h2>

                {selectedLocation.parentId && (
                  <p className="mt-2 text-sm text-slate-500">
                    Inside{" "}
                    {getLocationById(selectedLocation.parentId)?.name ||
                      "Unknown location"}
                  </p>
                )}
              </div>

              <button
                type="button"
                onClick={() => handleDeleteLocation(selectedLocation)}
                className="inline-flex w-fit items-center gap-2 rounded-lg border border-red-200 px-4 py-2 text-sm font-semibold text-red-700 hover:bg-red-50"
              >
                <Trash2 size={17} />
                Delete
              </button>
            </div>

            <section className="mt-6 grid gap-6 lg:grid-cols-2">
              <div>
                <h3 className="font-semibold text-slate-900">
                  Child Locations
                </h3>

                {childLocations.length === 0 ? (
                  <p className="mt-3 text-sm text-slate-500">
                    No child locations.
                  </p>
                ) : (
                  <div className="mt-3 space-y-2">
                    {childLocations.map((location) => (
                      <button
                        key={location.id}
                        type="button"
                        onClick={() => setSelectedLocationId(location.id)}
                        className="flex w-full items-center justify-between rounded-lg border border-slate-200 p-3 text-left hover:border-blue-300 hover:bg-slate-50"
                      >
                        <div>
                          <p className="font-medium text-slate-900">
                            {location.name}
                          </p>

                          <p className="text-xs text-slate-500">
                            {location.type}
                          </p>
                        </div>

                        <ChevronRight size={17} className="text-slate-400" />
                      </button>
                    ))}
                  </div>
                )}
              </div>

              <div>
                <h3 className="font-semibold text-slate-900">Assets</h3>

                {matchingAssets.length === 0 ? (
                  <p className="mt-3 text-sm text-slate-500">
                    No assets currently matched to this location.
                  </p>
                ) : (
                  <div className="mt-3 space-y-2">
                    {matchingAssets.map((asset) => (
                      <div
                        key={asset.id}
                        className="rounded-lg border border-slate-200 p-3"
                      >
                        <p className="text-xs font-semibold text-blue-700">
                          {asset.assetTag}
                        </p>

                        <p className="mt-1 font-medium text-slate-900">
                          {asset.name}
                        </p>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </section>
          </section>
        )}
      </section>
    </main>
  );
}

export default Locations;
