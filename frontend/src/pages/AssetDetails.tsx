import {
  AlertTriangle,
  ArrowLeft,
  Building2,
  Calendar,
  ClipboardList,
  History,
  MapPin,
  Pencil,
  PlusCircle,
  QrCode,
  Trash2,
  Wrench,
} from "lucide-react";
import { Link, useNavigate, useParams } from "react-router-dom";

import AssetQRCode from "../components/assets/AssetQRCode";
import { useAssets } from "../hooks/useAssets";
import { usePM } from "../hooks/usePM";
import type { AssetStatus } from "../types/asset";
import { getPMDateStatus } from "../utils/pmDates";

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

function getPMStatusClasses(status: "Upcoming" | "Due" | "Overdue") {
  switch (status) {
    case "Upcoming":
      return "bg-blue-100 text-blue-700";
    case "Due":
      return "bg-amber-100 text-amber-700";
    case "Overdue":
      return "bg-red-100 text-red-700";
  }
}

function formatDate(date?: string) {
  if (!date) {
    return "Not entered";
  }

  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  }).format(new Date(`${date}T12:00:00`));
}

function AssetDetails() {
  const navigate = useNavigate();
  const { assetId } = useParams();

  const { getAssetById, deleteAsset } = useAssets();
  const { getPlansByAssetId, completionRecords } = usePM();

  const asset = assetId ? getAssetById(assetId) : undefined;

  if (!asset) {
    return (
      <main className="min-h-screen bg-slate-100">
        <section className="mx-auto max-w-5xl">
          <Link
            to="/assets"
            className="inline-flex items-center gap-2 text-sm font-medium text-blue-700 hover:text-blue-800"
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

  const assetPlans = getPlansByAssetId(asset.id);
  const activePlans = assetPlans.filter((plan) => plan.isActive);

  const assetCompletionRecords = completionRecords
    .filter((record) => record.assetId === asset.id)
    .sort(
      (a, b) =>
        new Date(b.completedAt).getTime() - new Date(a.completedAt).getTime(),
    );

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

        <section className="mt-6 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
          <Link
            to={`/report-issue?assetId=${asset.id}`}
            className="inline-flex min-h-24 items-center gap-4 rounded-xl bg-blue-700 p-5 text-white shadow-sm transition hover:bg-blue-800"
          >
            <div className="rounded-lg bg-white/15 p-3">
              <PlusCircle size={24} />
            </div>

            <div>
              <p className="font-semibold">Report Issue</p>
              <p className="mt-1 text-sm text-blue-100">
                Create a request for this asset
              </p>
            </div>
          </Link>

          <Link
            to={
              activePlans[0]
                ? `/preventive-maintenance/${activePlans[0].id}`
                : `/preventive-maintenance/new?assetId=${asset.id}`
            }
            className="inline-flex min-h-24 items-center gap-4 rounded-xl border border-slate-200 bg-white p-5 shadow-sm transition hover:border-blue-300 hover:shadow-md"
          >
            <div className="rounded-lg bg-blue-100 p-3 text-blue-700">
              <Wrench size={24} />
            </div>

            <div>
              <p className="font-semibold text-slate-900">
                {activePlans.length > 0 ? "Start PM" : "Create PM"}
              </p>

              <p className="mt-1 text-sm text-slate-500">
                {activePlans.length > 0
                  ? `${activePlans.length} active plan${
                      activePlans.length === 1 ? "" : "s"
                    }`
                  : "Add a maintenance plan"}
              </p>
            </div>
          </Link>

          <a
            href="#maintenance-history"
            className="inline-flex min-h-24 items-center gap-4 rounded-xl border border-slate-200 bg-white p-5 shadow-sm transition hover:border-blue-300 hover:shadow-md"
          >
            <div className="rounded-lg bg-slate-100 p-3 text-slate-700">
              <History size={24} />
            </div>

            <div>
              <p className="font-semibold text-slate-900">View History</p>

              <p className="mt-1 text-sm text-slate-500">
                {assetCompletionRecords.length} PM completion
                {assetCompletionRecords.length === 1 ? "" : "s"}
              </p>
            </div>
          </a>

          <a
            href="#asset-qr-code"
            className="inline-flex min-h-24 items-center gap-4 rounded-xl border border-slate-200 bg-white p-5 shadow-sm transition hover:border-blue-300 hover:shadow-md"
          >
            <div className="rounded-lg bg-slate-100 p-3 text-slate-700">
              <QrCode size={24} />
            </div>

            <div>
              <p className="font-semibold text-slate-900">Print QR Label</p>

              <p className="mt-1 text-sm text-slate-500">
                Download or print the asset label
              </p>
            </div>
          </a>
        </section>

        {asset.status !== "Operational" && (
          <section className="mt-6 flex items-start gap-3 rounded-xl border border-amber-200 bg-amber-50 p-4">
            <AlertTriangle
              size={21}
              className="mt-0.5 shrink-0 text-amber-700"
            />

            <div>
              <p className="font-semibold text-amber-900">
                This asset requires attention
              </p>

              <p className="mt-1 text-sm text-amber-800">
                Current status: {asset.status}. Review open requests and
                preventive-maintenance needs.
              </p>
            </div>
          </section>
        )}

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
                <Building2
                  size={19}
                  className="mt-0.5 shrink-0 text-slate-400"
                />

                <div>
                  <p className="text-sm text-slate-500">Campus</p>
                  <p className="font-medium text-slate-900">{asset.campus}</p>
                </div>
              </div>

              <div className="flex gap-3">
                <Building2
                  size={19}
                  className="mt-0.5 shrink-0 text-slate-400"
                />

                <div>
                  <p className="text-sm text-slate-500">Building</p>
                  <p className="font-medium text-slate-900">{asset.building}</p>
                </div>
              </div>

              <div className="flex gap-3">
                <MapPin size={19} className="mt-0.5 shrink-0 text-slate-400" />

                <div>
                  <p className="text-sm text-slate-500">Room or area</p>
                  <p className="font-medium text-slate-900">
                    {asset.room || "Not entered"}
                  </p>
                </div>
              </div>

              <div className="flex gap-3">
                <Calendar
                  size={19}
                  className="mt-0.5 shrink-0 text-slate-400"
                />

                <div>
                  <p className="text-sm text-slate-500">Installed</p>
                  <p className="font-medium text-slate-900">
                    {formatDate(asset.installDate)}
                  </p>
                </div>
              </div>
            </div>
          </article>
        </section>

        <section className="mt-6 grid gap-6 lg:grid-cols-2">
          <article className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
            <div className="flex items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <Wrench className="text-blue-700" size={21} />

                <div>
                  <h2 className="text-lg font-semibold text-slate-900">
                    Preventive maintenance
                  </h2>

                  <p className="text-sm text-slate-500">
                    {activePlans.length} active plan
                    {activePlans.length === 1 ? "" : "s"}
                  </p>
                </div>
              </div>

              <Link
                to={`/preventive-maintenance/new?assetId=${asset.id}`}
                className="text-sm font-medium text-blue-700 hover:text-blue-800"
              >
                Add plan
              </Link>
            </div>

            {activePlans.length === 0 ? (
              <div className="mt-5 rounded-lg border border-dashed border-slate-300 p-6 text-center">
                <p className="font-medium text-slate-900">
                  No PM plans assigned
                </p>

                <p className="mt-2 text-sm text-slate-500">
                  Create a recurring plan for inspections or service.
                </p>

                <Link
                  to={`/preventive-maintenance/new?assetId=${asset.id}`}
                  className="mt-4 inline-flex rounded-lg bg-blue-700 px-4 py-2 text-sm font-medium text-white hover:bg-blue-800"
                >
                  Create PM Plan
                </Link>
              </div>
            ) : (
              <div className="mt-5 space-y-3">
                {activePlans.map((plan) => {
                  const dateStatus = getPMDateStatus(plan.nextDueDate);

                  return (
                    <Link
                      key={plan.id}
                      to={`/preventive-maintenance/${plan.id}`}
                      className="block rounded-lg border border-slate-200 p-4 transition hover:border-blue-300 hover:bg-slate-50"
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <p className="font-semibold text-slate-900">
                            {plan.title}
                          </p>

                          <p className="mt-1 text-sm text-slate-500">
                            {plan.frequency} · Due{" "}
                            {formatDate(plan.nextDueDate)}
                          </p>
                        </div>

                        <span
                          className={`rounded-full px-3 py-1 text-xs font-semibold ${getPMStatusClasses(
                            dateStatus,
                          )}`}
                        >
                          {dateStatus}
                        </span>
                      </div>
                    </Link>
                  );
                })}
              </div>
            )}
          </article>

          <article className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
            <h2 className="text-lg font-semibold text-slate-900">Notes</h2>

            <p className="mt-4 leading-7 text-slate-600">
              {asset.notes || "No notes have been entered."}
            </p>
          </article>
        </section>

        <section
          id="maintenance-history"
          className="mt-6 rounded-xl border border-slate-200 bg-white p-6 shadow-sm"
        >
          <div className="flex items-center gap-3">
            <ClipboardList className="text-blue-700" size={21} />

            <div>
              <h2 className="text-lg font-semibold text-slate-900">
                Maintenance history
              </h2>

              <p className="text-sm text-slate-500">
                Completed preventive-maintenance records for this asset.
              </p>
            </div>
          </div>

          {assetCompletionRecords.length === 0 ? (
            <div className="mt-5 rounded-lg border border-dashed border-slate-300 p-6 text-center">
              <p className="font-medium text-slate-900">
                No maintenance history yet
              </p>

              <p className="mt-2 text-sm text-slate-500">
                Completed PM records will appear here.
              </p>
            </div>
          ) : (
            <div className="mt-5 space-y-4">
              {assetCompletionRecords.map((record) => {
                const plan = assetPlans.find(
                  (item) => item.id === record.planId,
                );

                return (
                  <article
                    key={record.id}
                    className="rounded-lg border border-slate-200 p-4"
                  >
                    <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                      <div>
                        <p className="font-semibold text-slate-900">
                          {plan?.title || "Preventive maintenance"}
                        </p>

                        <p className="mt-1 text-sm text-slate-500">
                          Completed by {record.completedBy}
                        </p>
                      </div>

                      <p className="text-sm font-medium text-slate-600">
                        {new Date(record.completedAt).toLocaleDateString()}
                      </p>
                    </div>

                    {record.notes && (
                      <p className="mt-3 text-sm leading-6 text-slate-700">
                        {record.notes}
                      </p>
                    )}
                  </article>
                );
              })}
            </div>
          )}
        </section>

        <section id="asset-qr-code" className="mt-6 grid gap-6 lg:grid-cols-2">
          <AssetQRCode
            assetId={asset.id}
            assetTag={asset.assetTag}
            assetName={asset.name}
          />

          <article className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
            <h2 className="text-lg font-semibold text-slate-900">
              QR workflow
            </h2>

            <div className="mt-5 space-y-4 text-sm leading-6 text-slate-600">
              <p>
                Place the printed QR label directly on or near the equipment.
              </p>

              <p>
                Technicians can scan it with a phone to open the asset, review
                details, and access preventive-maintenance plans.
              </p>

              <p>
                The action cards at the top are designed for quick mobile use
                after scanning the label.
              </p>
            </div>
          </article>
        </section>
      </section>
    </main>
  );
}

export default AssetDetails;
