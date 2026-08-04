import {
  ArrowLeft,
  Building2,
  Calendar,
  MapPin,
  Pencil,
  Trash2,
  Wrench,
} from "lucide-react";
import { Link, useNavigate, useParams } from "react-router-dom";

import { useAssets } from "../hooks/useAssets";
import type { AssetStatus } from "../types/asset";
import AssetQRCode from "../components/assets/AssetQRCode";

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

function AssetDetails() {
  const navigate = useNavigate();
  const { assetId } = useParams();
  const { getAssetById, deleteAsset } = useAssets();

  const asset = assetId ? getAssetById(assetId) : undefined;

  if (!asset) {
    return (
      <main className="min-h-screen bg-slate-100">
        <section className="mx-auto max-w-5xl">
          <Link
            to="/assets"
            className="inline-flex items-center gap-2 text-sm font-medium text-blue-700"
          >
            <ArrowLeft size={18} />
            Back to assets
          </Link>

          <div className="mt-6 rounded-xl border border-slate-200 bg-white p-8 shadow-sm">
            <h1 className="text-2xl font-bold text-slate-900">
              Asset not found
            </h1>

            <p className="mt-2 text-slate-600">
              This asset may have been removed or the URL is invalid.
            </p>
          </div>
        </section>
      </main>
    );
  }

  if (!asset) {
    return (
      <main className="min-h-screen bg-slate-100">
        {/* asset not found content */}
      </main>
    );
  }

  const assetIdToDelete = asset.id;
  const assetName = asset.name;

  function handleDelete() {
    const shouldDelete = window.confirm(
      `Delete ${assetName}? This cannot be undone.`,
    );

    if (!shouldDelete) {
      return;
    }

    deleteAsset(assetIdToDelete);
    navigate("/assets");
  }
  return (
    <main className="min-h-screen bg-slate-100">
      <section className="mx-auto max-w-6xl">
        <Link
          to="/assets"
          className="inline-flex items-center gap-2 text-sm font-medium text-blue-700 hover:text-blue-800"
        >
          <ArrowLeft size={18} />
          Back to assets
        </Link>

        <header className="mt-5 flex flex-col gap-5 lg:flex-row lg:items-start lg:justify-between">
          <div>
            <p className="text-sm font-semibold text-blue-700">
              {asset.assetTag}
            </p>

            <h1 className="mt-2 text-3xl font-bold text-slate-900">
              {asset.name}
            </h1>

            <p className="mt-2 text-slate-600">{asset.category} asset record</p>
          </div>

          <div className="flex flex-wrap gap-3">
            <span
              className={`rounded-full px-4 py-2 text-sm font-semibold ${getStatusClasses(
                asset.status,
              )}`}
            >
              {asset.status}
            </span>

            <button
              type="button"
              disabled
              className="inline-flex items-center gap-2 rounded-lg border border-slate-300 px-4 py-2 text-sm font-medium text-slate-400"
            >
              <Pencil size={17} />
              Edit soon
            </button>

            <button
              type="button"
              onClick={handleDelete}
              className="inline-flex items-center gap-2 rounded-lg border border-red-200 px-4 py-2 text-sm font-medium text-red-700 hover:bg-red-50"
            >
              <Trash2 size={17} />
              Delete
            </button>
          </div>
        </header>

        <section className="mt-8 grid gap-6 lg:grid-cols-3">
          <article className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm lg:col-span-2">
            <h2 className="text-lg font-semibold text-slate-900">
              Asset overview
            </h2>

            <dl className="mt-6 grid gap-6 sm:grid-cols-2">
              <div>
                <dt className="text-sm text-slate-500">Manufacturer</dt>
                <dd className="mt-1 font-medium text-slate-900">
                  {asset.manufacturer || "Not entered"}
                </dd>
              </div>

              <div>
                <dt className="text-sm text-slate-500">Model</dt>
                <dd className="mt-1 font-medium text-slate-900">
                  {asset.model || "Not entered"}
                </dd>
              </div>

              <div>
                <dt className="text-sm text-slate-500">Serial number</dt>
                <dd className="mt-1 font-medium text-slate-900">
                  {asset.serialNumber || "Not entered"}
                </dd>
              </div>

              <div>
                <dt className="text-sm text-slate-500">Condition</dt>
                <dd className="mt-1 font-medium text-slate-900">
                  {asset.condition}
                </dd>
              </div>
            </dl>
          </article>

          <article className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
            <h2 className="text-lg font-semibold text-slate-900">Location</h2>

            <div className="mt-5 space-y-4">
              <div className="flex gap-3">
                <Building2 size={19} className="mt-0.5 text-slate-400" />
                <div>
                  <p className="text-sm text-slate-500">Campus</p>
                  <p className="font-medium text-slate-900">{asset.campus}</p>
                </div>
              </div>

              <div className="flex gap-3">
                <Building2 size={19} className="mt-0.5 text-slate-400" />
                <div>
                  <p className="text-sm text-slate-500">Building</p>
                  <p className="font-medium text-slate-900">{asset.building}</p>
                </div>
              </div>

              <div className="flex gap-3">
                <MapPin size={19} className="mt-0.5 text-slate-400" />
                <div>
                  <p className="text-sm text-slate-500">Room or area</p>
                  <p className="font-medium text-slate-900">
                    {asset.room || "Not entered"}
                  </p>
                </div>
              </div>

              <div className="flex gap-3">
                <Calendar size={19} className="mt-0.5 text-slate-400" />
                <div>
                  <p className="text-sm text-slate-500">Installed</p>
                  <p className="font-medium text-slate-900">
                    {asset.installDate || "Not entered"}
                  </p>
                </div>
              </div>
            </div>
          </article>
        </section>

        <section className="mt-6 grid gap-6 lg:grid-cols-2">
          <article className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
            <div className="flex items-center gap-3">
              <Wrench className="text-blue-700" size={21} />
              <h2 className="text-lg font-semibold text-slate-900">
                Preventive maintenance
              </h2>
            </div>

            <div className="mt-5 rounded-lg border border-dashed border-slate-300 p-6 text-center">
              <p className="font-medium text-slate-900">No PM plans assigned</p>

              <p className="mt-2 text-sm text-slate-500">
                PM plans for this asset will appear here.
              </p>

              <button
                type="button"
                disabled
                className="mt-4 rounded-lg bg-slate-200 px-4 py-2 text-sm font-medium text-slate-500"
              >
                Create PM soon
              </button>
            </div>
          </article>

          <article className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
            <h2 className="text-lg font-semibold text-slate-900">Notes</h2>

            <p className="mt-4 leading-7 text-slate-600">
              {asset.notes || "No notes have been entered."}
            </p>
          </article>
          <section className="mt-6 grid gap-6 lg:grid-cols-2">
            <AssetQRCode
              assetId={asset.id}
              assetTag={asset.assetTag}
              assetName={asset.name}
            />

            <article className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
              <h2 className="text-lg font-semibold text-slate-900">
                QR Workflow
              </h2>

              <div className="mt-5 space-y-4 text-sm text-slate-600">
                <p>
                  Place the printed QR label directly on or near the equipment.
                </p>

                <p>
                  Technicians can scan it with a phone to open the asset, review
                  details, and access preventive-maintenance plans.
                </p>

                <p>
                  Once work orders are connected to assets, the same QR page
                  will also show open repairs and full maintenance history.
                </p>
              </div>
            </article>
          </section>
        </section>
      </section>
    </main>
  );
}

export default AssetDetails;
