import {
  AlertTriangle,
  ArrowRight,
  Boxes,
  CalendarClock,
  CheckCircle2,
  ClipboardList,
  Clock3,
  PlusCircle,
  UserRound,
  Wrench,
} from "lucide-react";
import { Link } from "react-router-dom";

import { useAssets } from "../hooks/useAssets";
import { useAuth } from "../hooks/useAuth";
import { usePM } from "../hooks/usePM";
import { useRequests } from "../hooks/useRequests";
import { useWorkOrders } from "../hooks/useWorkOrders";
import { getPMDateStatus } from "../utils/pmDates";

function getGreeting() {
  const hour = new Date().getHours();

  if (hour < 12) {
    return "Good morning";
  }

  if (hour < 17) {
    return "Good afternoon";
  }

  return "Good evening";
}

function formatDate(date?: string) {
  if (!date) {
    return "Not scheduled";
  }

  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  }).format(new Date(`${date}T12:00:00`));
}

function Dashboard() {
  const { currentUser } = useAuth();
  const { requests } = useRequests();
  const { workOrders } = useWorkOrders();
  const { assets } = useAssets();
  const { plans } = usePM();

  const technicianName = currentUser
    ? `${currentUser.firstName} ${currentUser.lastName}`
    : "";

  /*
   * REQUESTS
   */

  const awaitingReview = requests.filter(
    (request) => request.status === "Awaiting Review",
  );

  /*
   * WORK ORDERS
   */

  const activeWorkOrders = workOrders.filter(
    (workOrder) =>
      workOrder.status !== "Completed" && workOrder.status !== "Cancelled",
  );

  const emergencyWorkOrders = activeWorkOrders.filter(
    (workOrder) => workOrder.priority === "Emergency",
  );

  const highPriorityWorkOrders = activeWorkOrders.filter(
    (workOrder) => workOrder.priority === "High",
  );

  const inProgressWorkOrders = workOrders.filter(
    (workOrder) => workOrder.status === "In Progress",
  );

  const waitingOnParts = workOrders.filter(
    (workOrder) => workOrder.status === "Waiting on Parts",
  );

  const completedWorkOrders = workOrders.filter(
    (workOrder) => workOrder.status === "Completed",
  );

  const assignedToMe = activeWorkOrders.filter(
    (workOrder) =>
      workOrder.assignedTo === technicianName ||
      workOrder.assignedTo === currentUser?.firstName,
  );

  /*
   * PREVENTIVE MAINTENANCE
   */

  const activePMPlans = plans.filter((plan) => plan.isActive);

  const overduePMs = activePMPlans.filter(
    (plan) => getPMDateStatus(plan.nextDueDate) === "Overdue",
  );

  const duePMs = activePMPlans.filter(
    (plan) => getPMDateStatus(plan.nextDueDate) === "Due",
  );

  const pmNeedsAttention = [...overduePMs, ...duePMs];

  /*
   * ASSETS
   */

  const assetsNeedingAttention = assets.filter(
    (asset) =>
      asset.status === "Needs Attention" || asset.status === "Out of Service",
  );

  /*
   * PRIORITY WORK
   */

  const priorityWorkOrders = [
    ...emergencyWorkOrders,
    ...highPriorityWorkOrders.filter(
      (highPriorityOrder) =>
        !emergencyWorkOrders.some(
          (emergencyOrder) => emergencyOrder.id === highPriorityOrder.id,
        ),
    ),
  ].slice(0, 5);

  const recentCompletedWorkOrders = [...completedWorkOrders]
    .sort(
      (a, b) =>
        new Date(b.completedAt ?? b.updatedAt).getTime() -
        new Date(a.completedAt ?? a.updatedAt).getTime(),
    )
    .slice(0, 5);

  return (
    <main>
      <section className="mx-auto max-w-7xl">
        {/* Header */}
        <header className="flex flex-col gap-5 lg:flex-row lg:items-start lg:justify-between">
          <div>
            <p className="text-sm font-semibold text-blue-700">
              SchoolFix Operations
            </p>

            <h1 className="mt-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              {getGreeting()}
              {currentUser?.firstName ? `, ${currentUser.firstName}` : ""}
            </h1>

            <p className="mt-2 max-w-2xl text-slate-600">
              Here&apos;s what needs attention across your facilities today.
            </p>
          </div>

          <Link
            to="/report-issue"
            className="inline-flex w-fit items-center justify-center gap-2 rounded-lg bg-blue-700 px-5 py-3 font-semibold text-white shadow-sm transition hover:bg-blue-800"
          >
            <PlusCircle size={19} />
            Report Issue
          </Link>
        </header>

        {/* Critical alerts */}
        {(emergencyWorkOrders.length > 0 || overduePMs.length > 0) && (
          <section className="mt-8 rounded-xl border border-red-200 bg-red-50 p-5">
            <div className="flex items-start gap-3">
              <AlertTriangle
                size={23}
                className="mt-0.5 shrink-0 text-red-700"
              />

              <div className="flex-1">
                <h2 className="font-semibold text-red-950">
                  Immediate attention required
                </h2>

                <p className="mt-1 text-sm text-red-800">
                  {emergencyWorkOrders.length} emergency work order
                  {emergencyWorkOrders.length === 1 ? "" : "s"} and{" "}
                  {overduePMs.length} overdue PM
                  {overduePMs.length === 1 ? "" : "s"}.
                </p>
              </div>

              <Link
                to="/work-orders"
                className="hidden text-sm font-semibold text-red-800 hover:text-red-950 sm:inline-flex"
              >
                Review work →
              </Link>
            </div>
          </section>
        )}

        {/* Top metrics */}
        <section className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <Link
            to="/work-orders"
            className="rounded-xl border border-red-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
          >
            <div className="flex items-center justify-between">
              <div className="rounded-lg bg-red-100 p-2.5 text-red-700">
                <AlertTriangle size={21} />
              </div>

              <ArrowRight size={18} className="text-slate-300" />
            </div>

            <p className="mt-5 text-sm font-medium text-slate-500">
              Emergencies
            </p>

            <p className="mt-1 text-3xl font-bold text-slate-900">
              {emergencyWorkOrders.length}
            </p>

            <p className="mt-2 text-xs text-slate-500">
              Require immediate attention
            </p>
          </Link>

          <Link
            to="/work-orders"
            className="rounded-xl border border-blue-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
          >
            <div className="flex items-center justify-between">
              <div className="rounded-lg bg-blue-100 p-2.5 text-blue-700">
                <Wrench size={21} />
              </div>

              <ArrowRight size={18} className="text-slate-300" />
            </div>

            <p className="mt-5 text-sm font-medium text-slate-500">
              Active Work Orders
            </p>

            <p className="mt-1 text-3xl font-bold text-slate-900">
              {activeWorkOrders.length}
            </p>

            <p className="mt-2 text-xs text-slate-500">
              {inProgressWorkOrders.length} currently in progress
            </p>
          </Link>

          <Link
            to="/preventive-maintenance"
            className="rounded-xl border border-amber-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
          >
            <div className="flex items-center justify-between">
              <div className="rounded-lg bg-amber-100 p-2.5 text-amber-700">
                <CalendarClock size={21} />
              </div>

              <ArrowRight size={18} className="text-slate-300" />
            </div>

            <p className="mt-5 text-sm font-medium text-slate-500">PM Due</p>

            <p className="mt-1 text-3xl font-bold text-slate-900">
              {pmNeedsAttention.length}
            </p>

            <p className="mt-2 text-xs text-slate-500">
              {overduePMs.length} overdue
            </p>
          </Link>

          <Link
            to="/my-requests"
            className="rounded-xl border border-violet-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
          >
            <div className="flex items-center justify-between">
              <div className="rounded-lg bg-violet-100 p-2.5 text-violet-700">
                <ClipboardList size={21} />
              </div>

              <ArrowRight size={18} className="text-slate-300" />
            </div>

            <p className="mt-5 text-sm font-medium text-slate-500">
              Awaiting Review
            </p>

            <p className="mt-1 text-3xl font-bold text-slate-900">
              {awaitingReview.length}
            </p>

            <p className="mt-2 text-xs text-slate-500">
              Facility requests to review
            </p>
          </Link>
        </section>

        {/* Secondary metrics */}
        <section className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <article className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
            <div className="flex items-center gap-3">
              <UserRound size={20} className="text-blue-700" />

              <div>
                <p className="text-sm text-slate-500">Assigned to Me</p>

                <p className="text-xl font-bold text-slate-900">
                  {assignedToMe.length}
                </p>
              </div>
            </div>
          </article>

          <article className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
            <div className="flex items-center gap-3">
              <Clock3 size={20} className="text-amber-700" />

              <div>
                <p className="text-sm text-slate-500">Waiting on Parts</p>

                <p className="text-xl font-bold text-slate-900">
                  {waitingOnParts.length}
                </p>
              </div>
            </div>
          </article>

          <article className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
            <div className="flex items-center gap-3">
              <Boxes size={20} className="text-slate-700" />

              <div>
                <p className="text-sm text-slate-500">Assets Tracked</p>

                <p className="text-xl font-bold text-slate-900">
                  {assets.length}
                </p>
              </div>
            </div>
          </article>

          <article className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
            <div className="flex items-center gap-3">
              <CheckCircle2 size={20} className="text-green-700" />

              <div>
                <p className="text-sm text-slate-500">Completed Work</p>

                <p className="text-xl font-bold text-slate-900">
                  {completedWorkOrders.length}
                </p>
              </div>
            </div>
          </article>
        </section>

        {/* Main dashboard content */}
        <section className="mt-8 grid gap-6 xl:grid-cols-3">
          {/* Priority Work */}
          <article className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6 xl:col-span-2">
            <div className="flex items-start justify-between gap-4">
              <div>
                <h2 className="text-lg font-semibold text-slate-900">
                  Priority Work
                </h2>

                <p className="mt-1 text-sm text-slate-500">
                  Emergency and high-priority corrective work.
                </p>
              </div>

              <Link
                to="/work-orders"
                className="shrink-0 text-sm font-semibold text-blue-700 hover:text-blue-800"
              >
                View all
              </Link>
            </div>

            {priorityWorkOrders.length === 0 ? (
              <div className="mt-6 rounded-xl border border-dashed border-slate-300 p-8 text-center">
                <CheckCircle2 size={34} className="mx-auto text-green-600" />

                <p className="mt-3 font-semibold text-slate-900">
                  No urgent work
                </p>

                <p className="mt-1 text-sm text-slate-500">
                  There are no emergency or high-priority work orders.
                </p>
              </div>
            ) : (
              <div className="mt-5 space-y-3">
                {priorityWorkOrders.map((workOrder) => (
                  <Link
                    key={workOrder.id}
                    to={`/work-orders/${workOrder.id}`}
                    className="block rounded-xl border border-slate-200 p-4 transition hover:border-blue-300 hover:bg-slate-50"
                  >
                    <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-2">
                          <p className="text-xs font-semibold uppercase tracking-wide text-blue-700">
                            {workOrder.workOrderNumber}
                          </p>

                          <span
                            className={`rounded-full px-2.5 py-1 text-xs font-semibold ${
                              workOrder.priority === "Emergency"
                                ? "bg-red-100 text-red-700"
                                : "bg-orange-100 text-orange-700"
                            }`}
                          >
                            {workOrder.priority}
                          </span>

                          <span className="rounded-full bg-slate-100 px-2.5 py-1 text-xs font-semibold text-slate-700">
                            {workOrder.status}
                          </span>
                        </div>

                        <h3 className="mt-2 font-semibold text-slate-900">
                          {workOrder.title}
                        </h3>

                        <p className="mt-1 text-sm text-slate-500">
                          {workOrder.location}
                        </p>
                      </div>

                      <div className="shrink-0 text-sm text-slate-500">
                        {workOrder.assignedTo || "Unassigned"}
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            )}
          </article>

          {/* PM due */}
          <article className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
            <div className="flex items-start justify-between gap-3">
              <div>
                <h2 className="text-lg font-semibold text-slate-900">PM Due</h2>

                <p className="mt-1 text-sm text-slate-500">
                  Upcoming maintenance attention.
                </p>
              </div>

              <CalendarClock size={21} className="text-slate-400" />
            </div>

            {pmNeedsAttention.length === 0 ? (
              <div className="mt-6 rounded-lg border border-dashed border-slate-300 p-6 text-center">
                <CheckCircle2 size={29} className="mx-auto text-green-600" />

                <p className="mt-3 font-medium text-slate-900">
                  PM schedule is clear
                </p>
              </div>
            ) : (
              <div className="mt-5 space-y-4">
                {pmNeedsAttention.slice(0, 5).map((plan) => {
                  const status = getPMDateStatus(plan.nextDueDate);

                  const asset = assets.find((item) => item.id === plan.assetId);

                  return (
                    <Link
                      key={plan.id}
                      to={`/preventive-maintenance/${plan.id}`}
                      className="block border-b border-slate-100 pb-4 last:border-0 last:pb-0"
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <p className="font-medium text-slate-900">
                            {plan.title}
                          </p>

                          <p className="mt-1 text-sm text-slate-500">
                            {asset?.name || "Unknown asset"}
                          </p>

                          <p className="mt-1 text-xs text-slate-400">
                            Due {formatDate(plan.nextDueDate)}
                          </p>
                        </div>

                        <span
                          className={`rounded-full px-2.5 py-1 text-xs font-semibold ${
                            status === "Overdue"
                              ? "bg-red-100 text-red-700"
                              : "bg-amber-100 text-amber-700"
                          }`}
                        >
                          {status}
                        </span>
                      </div>
                    </Link>
                  );
                })}
              </div>
            )}

            <Link
              to="/preventive-maintenance"
              className="mt-5 inline-flex items-center gap-1 text-sm font-semibold text-blue-700 hover:text-blue-800"
            >
              View PM program
              <ArrowRight size={15} />
            </Link>
          </article>
        </section>

        {/* My Work + Assets */}
        <section className="mt-6 grid gap-6 lg:grid-cols-2">
          {/* Assigned to Me */}
          <article className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
            <div className="flex items-start justify-between gap-4">
              <div>
                <h2 className="text-lg font-semibold text-slate-900">
                  Assigned to Me
                </h2>

                <p className="mt-1 text-sm text-slate-500">
                  Your current active work.
                </p>
              </div>

              <Link
                to="/technician"
                className="text-sm font-semibold text-blue-700 hover:text-blue-800"
              >
                Workspace
              </Link>
            </div>

            {assignedToMe.length === 0 ? (
              <div className="mt-5 rounded-lg border border-dashed border-slate-300 p-6 text-center">
                <UserRound size={30} className="mx-auto text-slate-400" />

                <p className="mt-3 font-medium text-slate-900">
                  No active assignments
                </p>
              </div>
            ) : (
              <div className="mt-5 space-y-3">
                {assignedToMe.slice(0, 5).map((workOrder) => (
                  <Link
                    key={workOrder.id}
                    to={`/work-orders/${workOrder.id}`}
                    className="flex items-center justify-between gap-4 rounded-lg border border-slate-200 p-4 hover:border-blue-300 hover:bg-slate-50"
                  >
                    <div className="min-w-0">
                      <p className="text-xs font-semibold text-blue-700">
                        {workOrder.workOrderNumber}
                      </p>

                      <p className="mt-1 truncate font-medium text-slate-900">
                        {workOrder.title}
                      </p>

                      <p className="mt-1 truncate text-sm text-slate-500">
                        {workOrder.location}
                      </p>
                    </div>

                    <span className="shrink-0 rounded-full bg-blue-100 px-3 py-1 text-xs font-semibold text-blue-700">
                      {workOrder.status}
                    </span>
                  </Link>
                ))}
              </div>
            )}
          </article>

          {/* Asset health */}
          <article className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
            <div className="flex items-start justify-between gap-4">
              <div>
                <h2 className="text-lg font-semibold text-slate-900">
                  Asset Health
                </h2>

                <p className="mt-1 text-sm text-slate-500">
                  Equipment currently requiring attention.
                </p>
              </div>

              <Link
                to="/assets"
                className="text-sm font-semibold text-blue-700 hover:text-blue-800"
              >
                Assets
              </Link>
            </div>

            {assetsNeedingAttention.length === 0 ? (
              <div className="mt-5 rounded-lg border border-dashed border-slate-300 p-6 text-center">
                <CheckCircle2 size={30} className="mx-auto text-green-600" />

                <p className="mt-3 font-medium text-slate-900">
                  Assets look healthy
                </p>

                <p className="mt-1 text-sm text-slate-500">
                  No tracked equipment currently needs attention.
                </p>
              </div>
            ) : (
              <div className="mt-5 space-y-3">
                {assetsNeedingAttention.slice(0, 5).map((asset) => (
                  <Link
                    key={asset.id}
                    to={`/assets/${asset.id}`}
                    className="flex items-center justify-between gap-4 rounded-lg border border-slate-200 p-4 hover:border-blue-300 hover:bg-slate-50"
                  >
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wide text-blue-700">
                        {asset.assetTag}
                      </p>

                      <p className="mt-1 font-medium text-slate-900">
                        {asset.name}
                      </p>

                      <p className="mt-1 text-sm text-slate-500">
                        {asset.building}
                        {asset.room ? ` · ${asset.room}` : ""}
                      </p>
                    </div>

                    <span
                      className={`shrink-0 rounded-full px-3 py-1 text-xs font-semibold ${
                        asset.status === "Out of Service"
                          ? "bg-red-100 text-red-700"
                          : "bg-amber-100 text-amber-700"
                      }`}
                    >
                      {asset.status}
                    </span>
                  </Link>
                ))}
              </div>
            )}
          </article>
        </section>

        {/* Recent activity */}
        <section className="mt-6 rounded-xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
          <div>
            <h2 className="text-lg font-semibold text-slate-900">
              Recent Completed Work
            </h2>

            <p className="mt-1 text-sm text-slate-500">
              Recently completed corrective maintenance.
            </p>
          </div>

          {recentCompletedWorkOrders.length === 0 ? (
            <div className="mt-5 rounded-lg border border-dashed border-slate-300 p-6 text-center">
              <p className="text-sm text-slate-500">
                No completed work orders yet.
              </p>
            </div>
          ) : (
            <div className="mt-5 divide-y divide-slate-100">
              {recentCompletedWorkOrders.map((workOrder) => (
                <Link
                  key={workOrder.id}
                  to={`/work-orders/${workOrder.id}`}
                  className="flex flex-col gap-3 py-4 first:pt-0 last:pb-0 sm:flex-row sm:items-center sm:justify-between"
                >
                  <div className="flex items-start gap-3">
                    <div className="rounded-lg bg-green-100 p-2 text-green-700">
                      <CheckCircle2 size={18} />
                    </div>

                    <div>
                      <p className="font-medium text-slate-900">
                        {workOrder.title}
                      </p>

                      <p className="mt-1 text-sm text-slate-500">
                        {workOrder.workOrderNumber} ·{" "}
                        {workOrder.assignedTo || "Unassigned"}
                      </p>
                    </div>
                  </div>

                  <p className="text-sm text-slate-500">
                    {workOrder.completedAt
                      ? new Date(workOrder.completedAt).toLocaleDateString()
                      : "Completed"}
                  </p>
                </Link>
              ))}
            </div>
          )}
        </section>
      </section>
    </main>
  );
}

export default Dashboard;
