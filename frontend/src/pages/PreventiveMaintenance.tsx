import {
  AlertTriangle,
  CalendarClock,
  CheckCircle2,
  Clock3,
  Plus,
  Wrench,
} from "lucide-react";
import { Link } from "react-router-dom";

import { useAssets } from "../hooks/useAssets";
import { usePM } from "../hooks/usePM";
import { getPMDateStatus } from "../utils/pmDates";

function formatDate(date: string) {
  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  }).format(new Date(`${date}T12:00:00`));
}

function PreventiveMaintenance() {
  const { plans, completionRecords } = usePM();
  const { getAssetById } = useAssets();

  const activePlans = plans.filter((plan) => plan.isActive);

  const overduePlans = activePlans.filter(
    (plan) => getPMDateStatus(plan.nextDueDate) === "Overdue",
  );

  const duePlans = activePlans.filter(
    (plan) => getPMDateStatus(plan.nextDueDate) === "Due",
  );

  const upcomingPlans = activePlans.filter(
    (plan) => getPMDateStatus(plan.nextDueDate) === "Upcoming",
  );

  function renderPlanCard(plan: (typeof plans)[number]) {
    const asset = getAssetById(plan.assetId);
    const dateStatus = getPMDateStatus(plan.nextDueDate);

    const statusClasses =
      dateStatus === "Overdue"
        ? "bg-red-100 text-red-700"
        : dateStatus === "Due"
          ? "bg-amber-100 text-amber-700"
          : "bg-blue-100 text-blue-700";

    return (
      <article
        key={plan.id}
        className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm transition hover:border-blue-300 hover:shadow-md"
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-blue-700">
              {plan.frequency}
            </p>

            <h3 className="mt-1 text-lg font-semibold text-slate-900">
              {plan.title}
            </h3>
          </div>

          <span
            className={`rounded-full px-3 py-1 text-xs font-semibold ${statusClasses}`}
          >
            {dateStatus}
          </span>
        </div>

        <div className="mt-4 space-y-3 text-sm">
          <div>
            <p className="text-slate-500">Asset</p>
            <p className="font-medium text-slate-900">
              {asset?.name ?? "Asset not found"}
            </p>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <p className="text-slate-500">Next due</p>
              <p className="font-medium text-slate-900">
                {formatDate(plan.nextDueDate)}
              </p>
            </div>

            <div>
              <p className="text-slate-500">Assigned to</p>
              <p className="font-medium text-slate-900">
                {plan.assignedTo || "Unassigned"}
              </p>
            </div>
          </div>

          <div>
            <p className="text-slate-500">Checklist</p>
            <p className="font-medium text-slate-900">
              {plan.checklist.length} items
            </p>
          </div>
        </div>

        <Link
          to={`/preventive-maintenance/${plan.id}`}
          className="mt-5 block rounded-lg border border-slate-300 px-4 py-2.5 text-center text-sm font-medium text-slate-700 hover:bg-slate-50"
        >
          View PM Plan
        </Link>
      </article>
    );
  }

  return (
    <main className="min-h-screen bg-slate-100">
      <section className="mx-auto max-w-7xl">
        <header className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm font-semibold text-blue-700">
              Preventive Maintenance
            </p>

            <h1 className="mt-2 text-3xl font-bold text-slate-900">
              PM Program
            </h1>

            <p className="mt-2 text-slate-600">
              Track recurring inspections, service checklists, and maintenance
              compliance.
            </p>
          </div>

          <Link
            to="/preventive-maintenance/new"
            className="inline-flex w-fit items-center gap-2 rounded-lg bg-blue-700 px-4 py-3 font-medium text-white hover:bg-blue-800"
          >
            <Plus size={19} />
            Create PM Plan
          </Link>
        </header>

        <section className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <article className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
            <CalendarClock className="text-slate-500" size={22} />
            <p className="mt-4 text-sm font-medium text-slate-500">
              Active Plans
            </p>
            <p className="mt-1 text-3xl font-bold text-slate-900">
              {activePlans.length}
            </p>
          </article>

          <article className="rounded-xl border border-red-200 bg-white p-5 shadow-sm">
            <AlertTriangle className="text-red-600" size={22} />
            <p className="mt-4 text-sm font-medium text-slate-500">Overdue</p>
            <p className="mt-1 text-3xl font-bold text-red-700">
              {overduePlans.length}
            </p>
          </article>

          <article className="rounded-xl border border-amber-200 bg-white p-5 shadow-sm">
            <Clock3 className="text-amber-600" size={22} />
            <p className="mt-4 text-sm font-medium text-slate-500">
              Due Within 7 Days
            </p>
            <p className="mt-1 text-3xl font-bold text-amber-700">
              {duePlans.length}
            </p>
          </article>

          <article className="rounded-xl border border-green-200 bg-white p-5 shadow-sm">
            <CheckCircle2 className="text-green-600" size={22} />
            <p className="mt-4 text-sm font-medium text-slate-500">
              Completed Records
            </p>
            <p className="mt-1 text-3xl font-bold text-green-700">
              {completionRecords.length}
            </p>
          </article>
        </section>

        {overduePlans.length > 0 && (
          <section className="mt-8">
            <div className="flex items-center gap-3">
              <AlertTriangle className="text-red-600" size={22} />
              <div>
                <h2 className="text-xl font-semibold text-slate-900">
                  Overdue
                </h2>
                <p className="text-sm text-slate-600">
                  These PM tasks require immediate attention.
                </p>
              </div>
            </div>

            <div className="mt-4 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
              {overduePlans.map(renderPlanCard)}
            </div>
          </section>
        )}

        <section className="mt-8">
          <div className="flex items-center gap-3">
            <Clock3 className="text-amber-600" size={22} />
            <div>
              <h2 className="text-xl font-semibold text-slate-900">Due Soon</h2>
              <p className="text-sm text-slate-600">
                PM tasks due within the next seven days.
              </p>
            </div>
          </div>

          {duePlans.length === 0 ? (
            <div className="mt-4 rounded-xl border border-dashed border-slate-300 bg-white p-8 text-center">
              <Wrench className="mx-auto text-slate-400" size={34} />
              <p className="mt-3 font-medium text-slate-900">
                Nothing due soon
              </p>
            </div>
          ) : (
            <div className="mt-4 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
              {duePlans.map(renderPlanCard)}
            </div>
          )}
        </section>

        <section className="mt-8">
          <div className="flex items-center gap-3">
            <CalendarClock className="text-blue-700" size={22} />
            <div>
              <h2 className="text-xl font-semibold text-slate-900">Upcoming</h2>
              <p className="text-sm text-slate-600">
                Scheduled preventive maintenance beyond seven days.
              </p>
            </div>
          </div>

          {upcomingPlans.length === 0 ? (
            <div className="mt-4 rounded-xl border border-dashed border-slate-300 bg-white p-8 text-center">
              <p className="font-medium text-slate-900">No upcoming PM plans</p>
            </div>
          ) : (
            <div className="mt-4 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
              {upcomingPlans.map(renderPlanCard)}
            </div>
          )}
        </section>
      </section>
    </main>
  );
}

export default PreventiveMaintenance;
