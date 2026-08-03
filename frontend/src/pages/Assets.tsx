import { useMemo, useState } from "react";
import {
  AlertTriangle,
  Box,
  Building2,
  MapPin,
  Plus,
  Search,
} from "lucide-react";

import { useAssets } from "../hooks/useAssets";
import type { AssetCategory, AssetStatus } from "../types/asset";
import { Link } from "react-router-dom";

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

  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState<AssetStatus | "All">("All");
  const [categoryFilter, setCategoryFilter] = useState<AssetCategory | "All">(
    "All",
  );

  const filteredAssets = useMemo(() => {
    const normalizedSearch = searchTerm.trim().toLowerCase();

    return assets.filter((asset) => {
      const matchesSearch =
        normalizedSearch.length === 0 ||
        asset.name.toLowerCase().includes(normalizedSearch) ||
        asset.assetTag.toLowerCase().includes(normalizedSearch) ||
        asset.building.toLowerCase().includes(normalizedSearch) ||
        asset.manufacturer?.toLowerCase().includes(normalizedSearch) ||
        asset.model?.toLowerCase().includes(normalizedSearch);

      const matchesStatus =
        statusFilter === "All" || asset.status === statusFilter;

      const matchesCategory =
        categoryFilter === "All" || asset.category === categoryFilter;

      return matchesSearch && matchesStatus && matchesCategory;
    });
  }, [assets, searchTerm, statusFilter, categoryFilter]);

  const operationalCount = assets.filter(
    (asset) => asset.status === "Operational",
  ).length;

  const attentionCount = assets.filter(
    (asset) => asset.status === "Needs Attention",
  ).length;

  const outOfServiceCount = assets.filter(
    (asset) => asset.status === "Out of Service",
  ).length;

  return (
    <main className="min-h-screen bg-slate-100">
      <section className="mx-auto max-w-7xl">
        <header className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm font-semibold text-blue-700">
              Asset Management
            </p>

            <h1 className="mt-2 text-3xl font-bold text-slate-900">
              Campus Assets
            </h1>

            <p className="mt-2 text-slate-600">
              Track equipment, condition, location, and maintenance history.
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

        <section className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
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

              <Box size={20} className="text-green-600" />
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
        </section>

        <section className="mt-8 rounded-xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5">
          <div className="grid gap-4 lg:grid-cols-[1fr_220px_220px]">
            <label className="relative">
              <Search
                size={19}
                className="pointer-events-none absolute left-3 top-3.5 text-slate-400"
              />

              <input
                type="search"
                value={searchTerm}
                onChange={(event) => setSearchTerm(event.target.value)}
                placeholder="Search assets, tags, buildings, or models..."
                className="w-full rounded-lg border border-slate-300 py-3 pl-10 pr-4 outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
              />
            </label>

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

            <select
              value={categoryFilter}
              onChange={(event) =>
                setCategoryFilter(event.target.value as AssetCategory | "All")
              }
              className="rounded-lg border border-slate-300 bg-white px-4 py-3 outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
            >
              {categoryOptions.map((category) => (
                <option key={category} value={category}>
                  {category === "All" ? "All categories" : category}
                </option>
              ))}
            </select>
          </div>
        </section>

        <section className="mt-6">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-lg font-semibold text-slate-900">
              Asset Directory
            </h2>

            <p className="text-sm text-slate-500">
              {filteredAssets.length} shown
            </p>
          </div>

          {filteredAssets.length === 0 ? (
            <div className="rounded-xl border border-dashed border-slate-300 bg-white p-10 text-center">
              <Box className="mx-auto text-slate-400" size={36} />

              <h3 className="mt-4 font-semibold text-slate-900">
                No assets found
              </h3>

              <p className="mt-2 text-sm text-slate-500">
                Try changing the search term or filters.
              </p>
            </div>
          ) : (
            <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
              {filteredAssets.map((asset) => (
                <article
                  key={asset.id}
                  className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm transition hover:border-blue-300 hover:shadow-md"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wide text-blue-700">
                        {asset.assetTag}
                      </p>

                      <h3 className="mt-1 text-lg font-semibold text-slate-900">
                        {asset.name}
                      </h3>
                    </div>

                    <span
                      className={`rounded-full px-3 py-1 text-xs font-semibold ${getStatusClasses(
                        asset.status,
                      )}`}
                    >
                      {asset.status}
                    </span>
                  </div>

                  <p className="mt-3 text-sm font-medium text-slate-600">
                    {asset.category}
                  </p>

                  <div className="mt-4 space-y-3 border-t border-slate-100 pt-4">
                    <div className="flex gap-3">
                      <Building2
                        size={18}
                        className="mt-0.5 shrink-0 text-slate-400"
                      />

                      <p className="text-sm text-slate-600">
                        {asset.campus} · {asset.building}
                      </p>
                    </div>

                    {asset.room && (
                      <div className="flex gap-3">
                        <MapPin
                          size={18}
                          className="mt-0.5 shrink-0 text-slate-400"
                        />

                        <p className="text-sm text-slate-600">{asset.room}</p>
                      </div>
                    )}
                  </div>

                  <div className="mt-4 grid grid-cols-2 gap-3 rounded-lg bg-slate-50 p-3 text-sm">
                    <div>
                      <p className="text-xs text-slate-500">Manufacturer</p>
                      <p className="mt-1 font-medium text-slate-800">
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
              ))}
            </div>
          )}
        </section>
      </section>
    </main>
  );
}

export default Assets;
