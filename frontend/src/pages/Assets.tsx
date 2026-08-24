import { useMemo, useState } from "react";
import {
  AlertTriangle,
  Box,
  Building2,
  CheckCircle2,
  FilterX,
  Link2Off,
  MapPin,
  Plus,
  Search,
} from "lucide-react";
import { Link } from "react-router-dom";

import { useAssets } from "../hooks/useAssets";
import { useLocations } from "../hooks/useLocations";
import type { AssetCategory, AssetStatus } from "../types/asset";

const statusOptions: Array<AssetStatus | "All"> = [
  "All",
  "Operational",
  "Needs Attention",
  "Out of Service",
  "Retired",
];

const categoryOptions: Array<AssetCategory | "All"> = [
  "All",
  "HVAC",
  "Electrical",
  "Plumbing",
  "Technology",
  "Kitchen",
  "Safety",
  "Vehicle",
  "Grounds",
  "Other",
];

function getStatusClasses(status: AssetStatus) {
  switch (status) {
    case "Operational":
      return "bg-green-100 text-green-700";

    case "Needs Attention":
      return "bg-amber-100 text-amber-700";

    case "Out of Service":
      return "bg-red-100 text-red-700";

    case "Retired":
      return "bg-slate-200 text-slate-700";
  }
}

function Assets() {
  const { assets } = useAssets();

  const { locations, getLocationPath } = useLocations();

  const [searchTerm, setSearchTerm] = useState("");

  const [statusFilter, setStatusFilter] = useState<AssetStatus | "All">("All");

  const [categoryFilter, setCategoryFilter] = useState<AssetCategory | "All">(
    "All",
  );

  const [campusFilter, setCampusFilter] = useState("All");
  const [buildingFilter, setBuildingFilter] = useState("All");

  /*
   * ---------------------------------------------------------
   * LOCATION OPTIONS
   * ---------------------------------------------------------
   */

  const campuses = useMemo(
    () =>
      locations
        .filter((location) => location.type === "Campus" && location.isActive)
        .sort((a, b) => a.name.localeCompare(b.name)),
    [locations],
  );

  const buildings = useMemo(() => {
    const allBuildings = locations.filter(
      (location) => location.type === "Building" && location.isActive,
    );

    if (campusFilter === "All") {
      return allBuildings.sort((a, b) => a.name.localeCompare(b.name));
    }

    return allBuildings
      .filter((location) => location.parentId === campusFilter)
      .sort((a, b) => a.name.localeCompare(b.name));
  }, [locations, campusFilter]);

  /*
   * ---------------------------------------------------------
   * COUNTS
   * ---------------------------------------------------------
   */

  const operationalCount = assets.filter(
    (asset) => asset.status === "Operational",
  ).length;

  const attentionCount = assets.filter(
    (asset) => asset.status === "Needs Attention",
  ).length;

  const outOfServiceCount = assets.filter(
    (asset) => asset.status === "Out of Service",
  ).length;

  const unlinkedAssetCount = assets.filter((asset) => !asset.locationId).length;

  /*
   * ---------------------------------------------------------
   * FILTERING
   * ---------------------------------------------------------
   */

  const filteredAssets = useMemo(() => {
    const normalizedSearch = searchTerm.trim().toLowerCase();

    return assets.filter((asset) => {
      const locationPath = asset.locationId
        ? getLocationPath(asset.locationId)
        : [];

      const campusLocation = locationPath.find(
        (location) => location.type === "Campus",
      );

      const buildingLocation = locationPath.find(
        (location) => location.type === "Building",
      );

      const roomLocation = locationPath.find(
        (location) => location.type === "Room" || location.type === "Area",
      );

      /*
       * New assets use locationId.
       *
       * Older assets fall back to the text fields.
       */
      const campusName = campusLocation?.name || asset.campus;

      const buildingName = buildingLocation?.name || asset.building;

      const roomName = roomLocation?.name || asset.room || "";

      const searchableValues = [
        asset.name,
        asset.assetTag,
        asset.category,
        asset.manufacturer,
        asset.model,
        asset.serialNumber,
        campusName,
        buildingName,
        roomName,
      ]
        .filter(Boolean)
        .map((value) => value!.toLowerCase());

      const matchesSearch =
        normalizedSearch.length === 0 ||
        searchableValues.some((value) => value.includes(normalizedSearch));

      const matchesStatus =
        statusFilter === "All" || asset.status === statusFilter;

      const matchesCategory =
        categoryFilter === "All" || asset.category === categoryFilter;

      /*
       * Location filters support BOTH new location-linked
       * assets and legacy assets.
       */

      const selectedCampus =
        campusFilter !== "All"
          ? locations.find((location) => location.id === campusFilter)
          : undefined;

      const selectedBuilding =
        buildingFilter !== "All"
          ? locations.find((location) => location.id === buildingFilter)
          : undefined;

      const matchesCampus =
        campusFilter === "All" ||
        campusLocation?.id === campusFilter ||
        (!asset.locationId && asset.campus === selectedCampus?.name);

      const matchesBuilding =
        buildingFilter === "All" ||
        buildingLocation?.id === buildingFilter ||
        (!asset.locationId && asset.building === selectedBuilding?.name);

      return (
        matchesSearch &&
        matchesStatus &&
        matchesCategory &&
        matchesCampus &&
        matchesBuilding
      );
    });
  }, [
    assets,
    searchTerm,
    statusFilter,
    categoryFilter,
    campusFilter,
    buildingFilter,
    locations,
    getLocationPath,
  ]);

  const filtersActive =
    searchTerm.trim().length > 0 ||
    statusFilter !== "All" ||
    categoryFilter !== "All" ||
    campusFilter !== "All" ||
    buildingFilter !== "All";

  function handleCampusFilterChange(campusId: string) {
    setCampusFilter(campusId);

    /*
     * If campus changes, the existing building
     * selection may no longer belong to it.
     */
    setBuildingFilter("All");
  }

  function clearFilters() {
    setSearchTerm("");
    setStatusFilter("All");
    setCategoryFilter("All");
    setCampusFilter("All");
    setBuildingFilter("All");
  }

  return (
    <main className="min-h-screen bg-slate-100">
      <section className="mx-auto max-w-7xl">
        {/* HEADER */}

        <header className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm font-semibold text-blue-700">
              Asset Management
            </p>

            <h1 className="mt-2 text-3xl font-bold text-slate-900">
              Campus Assets
            </h1>

            <p className="mt-2 max-w-2xl text-slate-600">
              Track equipment, condition, campus location, preventive
              maintenance, and repair history.
            </p>
          </div>

          <Link
            to="/assets/new"
            className="inline-flex w-fit items-center gap-2 rounded-lg bg-blue-700 px-4 py-3 font-medium text-white hover:bg-blue-800"
          >
            <Plus size={19} />
            Add Asset
          </Link>
        </header>

        {/* METRICS */}

        <section className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-5">
          <article className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between">
              <p className="text-sm font-medium text-slate-500">Total Assets</p>

              <Box size={20} className="text-slate-400" />
            </div>

            <p className="mt-3 text-3xl font-bold text-slate-900">
              {assets.length}
            </p>
          </article>

          <article className="rounded-xl border border-green-200 bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between">
              <p className="text-sm font-medium text-slate-500">Operational</p>

              <CheckCircle2 size={20} className="text-green-600" />
            </div>

            <p className="mt-3 text-3xl font-bold text-green-700">
              {operationalCount}
            </p>
          </article>

          <article className="rounded-xl border border-amber-200 bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between">
              <p className="text-sm font-medium text-slate-500">
                Needs Attention
              </p>

              <AlertTriangle size={20} className="text-amber-600" />
            </div>

            <p className="mt-3 text-3xl font-bold text-amber-700">
              {attentionCount}
            </p>
          </article>

          <article className="rounded-xl border border-red-200 bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between">
              <p className="text-sm font-medium text-slate-500">
                Out of Service
              </p>

              <AlertTriangle size={20} className="text-red-600" />
            </div>

            <p className="mt-3 text-3xl font-bold text-red-700">
              {outOfServiceCount}
            </p>
          </article>

          <article className="rounded-xl border border-violet-200 bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between">
              <p className="text-sm font-medium text-slate-500">
                Needs Location Link
              </p>

              <Link2Off size={20} className="text-violet-600" />
            </div>

            <p className="mt-3 text-3xl font-bold text-violet-700">
              {unlinkedAssetCount}
            </p>
          </article>
        </section>

        {/* FILTERS */}

        <section className="mt-8 rounded-xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5">
          <div className="flex items-center justify-between gap-4">
            <div>
              <h2 className="font-semibold text-slate-900">Find Assets</h2>

              <p className="mt-1 text-sm text-slate-500">
                Search or narrow the directory by location, category, or
                condition.
              </p>
            </div>

            {filtersActive && (
              <button
                type="button"
                onClick={clearFilters}
                className="inline-flex shrink-0 items-center gap-2 rounded-lg border border-slate-300 px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
              >
                <FilterX size={17} />
                Clear
              </button>
            )}
          </div>

          <div className="mt-5 grid gap-4 xl:grid-cols-5">
            {/* SEARCH */}

            <label className="relative xl:col-span-2">
              <Search
                size={19}
                className="pointer-events-none absolute left-3 top-3.5 text-slate-400"
              />

              <input
                type="search"
                value={searchTerm}
                onChange={(event) => setSearchTerm(event.target.value)}
                placeholder="Search assets, tags, rooms, models..."
                className="w-full rounded-lg border border-slate-300 py-3 pl-10 pr-4 outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
              />
            </label>

            {/* CAMPUS */}

            <select
              value={campusFilter}
              onChange={(event) => handleCampusFilterChange(event.target.value)}
              className="rounded-lg border border-slate-300 bg-white px-4 py-3 outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
            >
              <option value="All">All campuses</option>

              {campuses.map((campus) => (
                <option key={campus.id} value={campus.id}>
                  {campus.name}
                </option>
              ))}
            </select>

            {/* BUILDING */}

            <select
              value={buildingFilter}
              onChange={(event) => setBuildingFilter(event.target.value)}
              className="rounded-lg border border-slate-300 bg-white px-4 py-3 outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
            >
              <option value="All">All buildings</option>

              {buildings.map((building) => (
                <option key={building.id} value={building.id}>
                  {building.name}
                </option>
              ))}
            </select>

            {/* STATUS */}

            <select
              value={statusFilter}
              onChange={(event) =>
                setStatusFilter(event.target.value as AssetStatus | "All")
              }
              className="rounded-lg border border-slate-300 bg-white px-4 py-3 outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
            >
              {statusOptions.map((status) => (
                <option key={status} value={status}>
                  {status === "All" ? "All statuses" : status}
                </option>
              ))}
            </select>
          </div>

          <div className="mt-4 grid gap-4 sm:grid-cols-2 xl:grid-cols-5">
            <select
              value={categoryFilter}
              onChange={(event) =>
                setCategoryFilter(event.target.value as AssetCategory | "All")
              }
              className="rounded-lg border border-slate-300 bg-white px-4 py-3 outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100 xl:col-start-5"
            >
              {categoryOptions.map((category) => (
                <option key={category} value={category}>
                  {category === "All" ? "All categories" : category}
                </option>
              ))}
            </select>
          </div>
        </section>

        {/* DIRECTORY */}

        <section className="mt-6">
          <div className="mb-4 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="text-lg font-semibold text-slate-900">
                Asset Directory
              </h2>

              <p className="mt-1 text-sm text-slate-500">
                Browse equipment across your facilities.
              </p>
            </div>

            <p className="text-sm font-medium text-slate-500">
              {filteredAssets.length} of {assets.length} shown
            </p>
          </div>

          {filteredAssets.length === 0 ? (
            <div className="rounded-xl border border-dashed border-slate-300 bg-white p-10 text-center">
              <Box className="mx-auto text-slate-400" size={36} />

              <h3 className="mt-4 font-semibold text-slate-900">
                No assets found
              </h3>

              <p className="mt-2 text-sm text-slate-500">
                Try changing the search term or clearing one of your filters.
              </p>

              {filtersActive && (
                <button
                  type="button"
                  onClick={clearFilters}
                  className="mt-4 rounded-lg bg-blue-700 px-4 py-2.5 text-sm font-semibold text-white hover:bg-blue-800"
                >
                  Clear Filters
                </button>
              )}
            </div>
          ) : (
            <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
              {filteredAssets.map((asset) => {
                const locationPath = asset.locationId
                  ? getLocationPath(asset.locationId)
                  : [];

                const campusLocation = locationPath.find(
                  (location) => location.type === "Campus",
                );

                const buildingLocation = locationPath.find(
                  (location) => location.type === "Building",
                );

                const roomLocation = locationPath.find(
                  (location) =>
                    location.type === "Room" || location.type === "Area",
                );

                const campusName = campusLocation?.name || asset.campus;

                const buildingName = buildingLocation?.name || asset.building;

                const roomName = roomLocation?.name || asset.room;

                return (
                  <article
                    key={asset.id}
                    className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm transition hover:border-blue-300 hover:shadow-md"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="min-w-0">
                        <p className="text-xs font-semibold uppercase tracking-wide text-blue-700">
                          {asset.assetTag}
                        </p>

                        <h3 className="mt-1 truncate text-lg font-semibold text-slate-900">
                          {asset.name}
                        </h3>
                      </div>

                      <span
                        className={`shrink-0 rounded-full px-3 py-1 text-xs font-semibold ${getStatusClasses(
                          asset.status,
                        )}`}
                      >
                        {asset.status}
                      </span>
                    </div>

                    <div className="mt-3 flex flex-wrap items-center gap-2">
                      <span className="rounded-full bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-700">
                        {asset.category}
                      </span>

                      {!asset.locationId && (
                        <span className="inline-flex items-center gap-1 rounded-full bg-violet-100 px-2.5 py-1 text-xs font-medium text-violet-700">
                          <Link2Off size={13} />
                          Legacy Location
                        </span>
                      )}
                    </div>

                    {/* LOCATION */}

                    <div className="mt-4 space-y-3 border-t border-slate-100 pt-4">
                      <div className="flex gap-3">
                        <Building2
                          size={18}
                          className="mt-0.5 shrink-0 text-slate-400"
                        />

                        <div>
                          <p className="text-xs text-slate-400">
                            Campus / Building
                          </p>

                          <p className="mt-1 text-sm font-medium text-slate-700">
                            {campusName} · {buildingName}
                          </p>
                        </div>
                      </div>

                      {roomName && (
                        <div className="flex gap-3">
                          <MapPin
                            size={18}
                            className="mt-0.5 shrink-0 text-slate-400"
                          />

                          <div>
                            <p className="text-xs text-slate-400">
                              Room / Area
                            </p>

                            <p className="mt-1 text-sm font-medium text-slate-700">
                              {roomName}
                            </p>
                          </div>
                        </div>
                      )}
                    </div>

                    {/* EQUIPMENT SUMMARY */}

                    <div className="mt-4 grid grid-cols-2 gap-3 rounded-lg bg-slate-50 p-3 text-sm">
                      <div>
                        <p className="text-xs text-slate-500">Manufacturer</p>

                        <p className="mt-1 truncate font-medium text-slate-800">
                          {asset.manufacturer || "Not entered"}
                        </p>
                      </div>

                      <div>
                        <p className="text-xs text-slate-500">Condition</p>

                        <p className="mt-1 font-medium text-slate-800">
                          {asset.condition}
                        </p>
                      </div>
                    </div>

                    <Link
                      to={`/assets/${asset.id}`}
                      className="mt-5 block w-full rounded-lg border border-slate-300 px-4 py-2.5 text-center text-sm font-medium text-slate-700 hover:bg-slate-50"
                    >
                      View Asset
                    </Link>
                  </article>
                );
              })}
            </div>
          )}
        </section>
      </section>
    </main>
  );
}

export default Assets;
