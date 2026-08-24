import {
  ArrowLeft,
  Building2,
  Calendar,
  CheckCircle2,
  ClipboardList,
  Clock3,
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
import { useLocations } from "../hooks/useLocations";
import { usePM } from "../hooks/usePM";
import { useWorkOrders } from "../hooks/useWorkOrders";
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
  }).format(new Date(date));
}

function AssetDetails() {
  const navigate = useNavigate();
  const { assetId } = useParams();

  const { getAssetById, deleteAsset } = useAssets();

  const { getLocationPath } = useLocations();

  const { getPlansByAssetId, completionRecords } = usePM();

  const { workOrders } = useWorkOrders();

  const asset = assetId ? getAssetById(assetId) : undefined;

  if (!asset) {
    return (
      <main className="mx-auto max-w-5xl">
        <Link
          to="/assets"
          className="inline-flex items-center gap-2 text-sm font-medium text-blue-700"
        >
          <ArrowLeft size={18} />
          Back to assets
        </Link>

        <div className="mt-6 rounded-xl border border-slate-200 bg-white p-8 shadow-sm">
          <h1 className="text-2xl font-bold text-slate-900">Asset not found</h1>
        </div>
      </main>
    );
  }

  const assetIdToDelete = asset.id;
  const assetName = asset.name;

  const locationPath = asset.locationId
    ? getLocationPath(asset.locationId)
    : [];

  const assetPlans = getPlansByAssetId(asset.id);

  const activePlans = assetPlans.filter((plan) => plan.isActive);

  const assetWorkOrders = workOrders
    .filter((workOrder) => workOrder.assetId === asset.id)
    .sort(
      (a, b) =>
        new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime(),
    );

  const openWorkOrders = assetWorkOrders.filter(
    (workOrder) =>
      workOrder.status !== "Completed" && workOrder.status !== "Cancelled",
  );

  const completedWorkOrders = assetWorkOrders.filter(
    (workOrder) => workOrder.status === "Completed",
  );

  const assetPMRecords = completionRecords
    .filter((record) => record.assetId === asset.id)
    .sort(
      (a, b) =>
        new Date(b.completedAt).getTime() - new Date(a.completedAt).getTime(),
    );

  const totalLaborHours = assetWorkOrders.reduce(
    (total, workOrder) =>
      total +
      workOrder.laborEntries.reduce(
        (workOrderTotal, entry) => workOrderTotal + entry.hours,
        0,
      ),
    0,
  );

  const totalPartsCost = assetWorkOrders.reduce(
    (total, workOrder) =>
      total +
      workOrder.parts.reduce(
        (workOrderTotal, part) =>
          workOrderTotal + (part.unitCost ?? 0) * part.quantity,
        0,
      ),
    0,
  );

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
    <main className="mx-auto max-w-7xl">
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

          {locationPath.length > 0 && (
            <div className="mt-3 flex flex-wrap items-center gap-2 text-sm text-slate-500">
              <MapPin size={16} />

              {locationPath.map((location, index) => (
                <span
                  key={location.id}
                  className="inline-flex items-center gap-2"
                >
                  <span>{location.name}</span>

                  {index < locationPath.length - 1 && (
                    <span className="text-slate-300">→</span>
                  )}
                </span>
              ))}
            </div>
          )}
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

      {/* QUICK ACTIONS */}

      <section className="mt-6 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        <Link
          to={`/report-issue?assetId=${asset.id}`}
          className="flex min-h-24 items-center gap-4 rounded-xl bg-blue-700 p-5 text-white shadow-sm transition hover:bg-blue-800"
        >
          <PlusCircle size={25} />

          <div>
            <p className="font-semibold">Report Issue</p>

            <p className="mt-1 text-sm text-blue-100">Create corrective work</p>
          </div>
        </Link>

        <Link
          to={
            activePlans[0]
              ? `/preventive-maintenance/${activePlans[0].id}`
              : `/preventive-maintenance/new?assetId=${asset.id}`
          }
          className="flex min-h-24 items-center gap-4 rounded-xl border border-slate-200 bg-white p-5 shadow-sm transition hover:border-blue-300"
        >
          <Wrench size={25} className="text-blue-700" />

          <div>
            <p className="font-semibold text-slate-900">
              {activePlans.length > 0 ? "Start PM" : "Create PM"}
            </p>

            <p className="mt-1 text-sm text-slate-500">
              {activePlans.length} active plan
              {activePlans.length === 1 ? "" : "s"}
            </p>
          </div>
        </Link>

        <a
          href="#maintenance-history"
          className="flex min-h-24 items-center gap-4 rounded-xl border border-slate-200 bg-white p-5 shadow-sm transition hover:border-blue-300"
        >
          <History size={25} className="text-slate-700" />

          <div>
            <p className="font-semibold text-slate-900">History</p>

            <p className="mt-1 text-sm text-slate-500">
              {completedWorkOrders.length + assetPMRecords.length} maintenance
              records
            </p>
          </div>
        </a>

        <a
          href="#asset-qr-code"
          className="flex min-h-24 items-center gap-4 rounded-xl border border-slate-200 bg-white p-5 shadow-sm transition hover:border-blue-300"
        >
          <QrCode size={25} className="text-slate-700" />

          <div>
            <p className="font-semibold text-slate-900">QR Label</p>

            <p className="mt-1 text-sm text-slate-500">Print or download</p>
          </div>
        </a>
      </section>

      {/* ASSET HEALTH */}

      <section className="mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <article className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
          <ClipboardList size={20} className="text-blue-700" />

          <p className="mt-3 text-sm text-slate-500">Open Work Orders</p>

          <p className="mt-1 text-3xl font-bold text-slate-900">
            {openWorkOrders.length}
          </p>
        </article>

        <article className="rounded-xl border border-green-200 bg-white p-5 shadow-sm">
          <CheckCircle2 size={20} className="text-green-700" />

          <p className="mt-3 text-sm text-slate-500">Completed Repairs</p>

          <p className="mt-1 text-3xl font-bold text-green-700">
            {completedWorkOrders.length}
          </p>
        </article>

        <article className="rounded-xl border border-blue-200 bg-white p-5 shadow-sm">
          <Clock3 size={20} className="text-blue-700" />

          <p className="mt-3 text-sm text-slate-500">Labor Hours</p>

          <p className="mt-1 text-3xl font-bold text-blue-700">
            {totalLaborHours.toFixed(1)}
          </p>
        </article>

        <article className="rounded-xl border border-amber-200 bg-white p-5 shadow-sm">
          <Wrench size={20} className="text-amber-700" />

          <p className="mt-3 text-sm text-slate-500">Recorded Parts</p>

          <p className="mt-1 text-3xl font-bold text-amber-700">
            ${totalPartsCost.toFixed(0)}
          </p>
        </article>
      </section>

      {/* OVERVIEW + LOCATION */}

      <section className="mt-6 grid gap-6 lg:grid-cols-3">
        <article className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm lg:col-span-2">
          <h2 className="text-lg font-semibold text-slate-900">
            Asset Overview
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
              <dt className="text-sm text-slate-500">Serial Number</dt>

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
          <div className="flex items-center gap-3">
            <Building2 size={20} className="text-blue-700" />

            <h2 className="text-lg font-semibold text-slate-900">Location</h2>
          </div>

          {locationPath.length > 0 ? (
            <div className="mt-5 space-y-4">
              {locationPath.map((location) => (
                <div key={location.id} className="flex gap-3">
                  {location.type === "Campus" ? (
                    <Building2
                      size={18}
                      className="mt-0.5 shrink-0 text-slate-400"
                    />
                  ) : (
                    <MapPin
                      size={18}
                      className="mt-0.5 shrink-0 text-slate-400"
                    />
                  )}

                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">
                      {location.type}
                    </p>

                    <p className="mt-1 font-medium text-slate-900">
                      {location.name}
                    </p>
                  </div>
                </div>
              ))}

              {asset.locationId && (
                <Link
                  to="/locations"
                  className="mt-2 inline-flex text-sm font-semibold text-blue-700 hover:text-blue-800"
                >
                  View in Locations →
                </Link>
              )}
            </div>
          ) : (
            <div className="mt-5 space-y-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">
                  Campus
                </p>

                <p className="mt-1 font-medium text-slate-900">
                  {asset.campus}
                </p>
              </div>

              <div>
                <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">
                  Building
                </p>

                <p className="mt-1 font-medium text-slate-900">
                  {asset.building}
                </p>
              </div>

              <div>
                <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">
                  Room / Area
                </p>

                <p className="mt-1 font-medium text-slate-900">
                  {asset.room || "Not entered"}
                </p>
              </div>

              <p className="rounded-lg bg-amber-50 p-3 text-xs text-amber-800">
                This older asset has not yet been linked to the new location
                hierarchy.
              </p>
            </div>
          )}

          <div className="mt-5 border-t border-slate-100 pt-4">
            <div className="flex gap-3">
              <Calendar size={18} className="mt-0.5 shrink-0 text-slate-400" />

              <div>
                <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">
                  Installed
                </p>

                <p className="mt-1 font-medium text-slate-900">
                  {formatDate(asset.installDate)}
                </p>
              </div>
            </div>
          </div>
        </article>
      </section>

      {/* OPEN WORK ORDERS */}

      <section className="mt-6 rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="flex items-center justify-between gap-4">
          <div>
            <h2 className="text-lg font-semibold text-slate-900">
              Open Work Orders
            </h2>

            <p className="mt-1 text-sm text-slate-500">
              Active corrective maintenance.
            </p>
          </div>

          <Link
            to={`/report-issue?assetId=${asset.id}`}
            className="text-sm font-semibold text-blue-700"
          >
            Report issue
          </Link>
        </div>

        {openWorkOrders.length === 0 ? (
          <div className="mt-5 rounded-lg border border-dashed border-slate-300 p-7 text-center">
            <CheckCircle2 size={30} className="mx-auto text-green-600" />

            <p className="mt-3 font-semibold text-slate-900">
              No open work orders
            </p>
          </div>
        ) : (
          <div className="mt-5 grid gap-4 lg:grid-cols-2">
            {openWorkOrders.map((workOrder) => (
              <Link
                key={workOrder.id}
                to={`/work-orders/${workOrder.id}`}
                className="rounded-lg border border-slate-200 p-4 transition hover:border-blue-300 hover:bg-slate-50"
              >
                <div className="flex justify-between gap-3">
                  <p className="text-xs font-semibold text-blue-700">
                    {workOrder.workOrderNumber}
                  </p>

                  <span className="rounded-full bg-slate-100 px-2.5 py-1 text-xs font-semibold text-slate-700">
                    {workOrder.status}
                  </span>
                </div>

                <h3 className="mt-2 font-semibold text-slate-900">
                  {workOrder.title}
                </h3>

                <p className="mt-2 text-sm text-slate-500">
                  Assigned: {workOrder.assignedTo || "Unassigned"}
                </p>
              </Link>
            ))}
          </div>
        )}
      </section>

      {/* PREVENTIVE MAINTENANCE */}

      <section className="mt-6 rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-lg font-semibold text-slate-900">
              Preventive Maintenance
            </h2>

            <p className="mt-1 text-sm text-slate-500">
              Recurring maintenance plans.
            </p>
          </div>

          <Link
            to={`/preventive-maintenance/new?assetId=${asset.id}`}
            className="text-sm font-semibold text-blue-700"
          >
            Add PM
          </Link>
        </div>

        {activePlans.length === 0 ? (
          <p className="mt-5 text-sm text-slate-500">No PM plans assigned.</p>
        ) : (
          <div className="mt-5 grid gap-4 lg:grid-cols-2">
            {activePlans.map((plan) => {
              const status = getPMDateStatus(plan.nextDueDate);

              return (
                <Link
                  key={plan.id}
                  to={`/preventive-maintenance/${plan.id}`}
                  className="rounded-lg border border-slate-200 p-4 transition hover:border-blue-300"
                >
                  <div className="flex justify-between gap-3">
                    <div>
                      <p className="font-semibold text-slate-900">
                        {plan.title}
                      </p>

                      <p className="mt-1 text-sm text-slate-500">
                        Due {formatDate(plan.nextDueDate)}
                      </p>
                    </div>

                    <span
                      className={`rounded-full px-3 py-1 text-xs font-semibold ${getPMStatusClasses(
                        status,
                      )}`}
                    >
                      {status}
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>
        )}
      </section>

      {/* HISTORY */}

      <section
        id="maintenance-history"
        className="mt-6 rounded-xl border border-slate-200 bg-white p-6 shadow-sm"
      >
        <div className="flex items-center gap-3">
          <History size={21} className="text-blue-700" />

          <div>
            <h2 className="text-lg font-semibold text-slate-900">
              Maintenance History
            </h2>

            <p className="text-sm text-slate-500">
              Corrective repairs and preventive maintenance.
            </p>
          </div>
        </div>

        {completedWorkOrders.length === 0 && assetPMRecords.length === 0 ? (
          <p className="mt-5 text-sm text-slate-500">
            No maintenance history yet.
          </p>
        ) : (
          <div className="mt-5 space-y-4">
            {completedWorkOrders.map((workOrder) => (
              <Link
                key={workOrder.id}
                to={`/work-orders/${workOrder.id}`}
                className="block rounded-lg border border-slate-200 p-4 transition hover:border-blue-300"
              >
                <div className="flex flex-col gap-3 sm:flex-row sm:justify-between">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wide text-green-700">
                      Corrective Maintenance
                    </p>

                    <p className="mt-1 font-semibold text-slate-900">
                      {workOrder.title}
                    </p>

                    <p className="mt-1 text-sm text-slate-500">
                      {workOrder.workOrderNumber} ·{" "}
                      {workOrder.assignedTo || "Unassigned"}
                    </p>
                  </div>

                  <p className="text-sm font-medium text-slate-600">
                    {formatDate(workOrder.completedAt)}
                  </p>
                </div>
              </Link>
            ))}

            {assetPMRecords.map((record) => {
              const plan = assetPlans.find((item) => item.id === record.planId);

              return (
                <article
                  key={record.id}
                  className="rounded-lg border border-slate-200 p-4"
                >
                  <div className="flex flex-col gap-3 sm:flex-row sm:justify-between">
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wide text-blue-700">
                        Preventive Maintenance
                      </p>

                      <p className="mt-1 font-semibold text-slate-900">
                        {plan?.title || "PM Service"}
                      </p>

                      <p className="mt-1 text-sm text-slate-500">
                        Completed by {record.completedBy}
                      </p>
                    </div>

                    <p className="text-sm font-medium text-slate-600">
                      {formatDate(record.completedAt)}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </section>

      {/* NOTES */}

      <section className="mt-6 rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
        <h2 className="text-lg font-semibold text-slate-900">Asset Notes</h2>

        <p className="mt-4 leading-7 text-slate-600">
          {asset.notes || "No notes have been entered."}
        </p>
      </section>

      {/* QR */}

      <section id="asset-qr-code" className="mt-6 grid gap-6 lg:grid-cols-2">
        <AssetQRCode
          assetId={asset.id}
          assetTag={asset.assetTag}
          assetName={asset.name}
        />

        <article className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="text-lg font-semibold text-slate-900">QR Workflow</h2>

          <div className="mt-5 space-y-4 text-sm leading-6 text-slate-600">
            <p>Print this QR label and attach it directly to the equipment.</p>

            <p>
              Technicians can scan it to view active work orders, PM schedules,
              repair history, equipment details, and the asset&apos;s exact
              campus location.
            </p>

            <p>
              The same asset page can be used to report corrective work directly
              from the field.
            </p>
          </div>
        </article>
      </section>
    </main>
  );
}

export default AssetDetails;
