import {
  AlertTriangle,
  CalendarClock,
  CheckCircle2,
  Clock3,
  Package,
  Play,
  UserRoundCheck,
  Wrench,
} from "lucide-react";
import { Link } from "react-router-dom";

import { useAuth } from "../hooks/useAuth";
import { usePM } from "../hooks/usePM";
import { useWorkOrders } from "../hooks/useWorkOrders";
import { getPMDateStatus } from "../utils/pmDates";

function TechnicianDashboard() {
  const { currentUser } = useAuth();

  const { workOrders, assignWorkOrder, updateWorkOrderStatus } =
    useWorkOrders();

  const { plans } = usePM();

  const technicianName = currentUser
    ? `${currentUser.firstName} ${currentUser.lastName}`
    : "Technician";

  const activeWorkOrders = workOrders.filter(
    (workOrder) =>
      workOrder.status !== "Completed" && workOrder.status !== "Cancelled",
  );

  const assignedToMe = activeWorkOrders.filter(
    (workOrder) =>
      workOrder.assignedTo === technicianName ||
      workOrder.assignedTo === currentUser?.firstName,
  );

  const unassignedWorkOrders = activeWorkOrders.filter(
    (workOrder) => !workOrder.assignedTo,
  );

  const emergencyWorkOrders = activeWorkOrders.filter(
    (workOrder) => workOrder.priority === "Emergency",
  );

  const highPriorityWorkOrders = activeWorkOrders.filter(
    (workOrder) => workOrder.priority === "High",
  );

  const inProgressCount = workOrders.filter(
    (workOrder) => workOrder.status === "In Progress",
  ).length;

  const completedCount = workOrders.filter(
    (workOrder) => workOrder.status === "Completed",
  ).length;

  const waitingCount = workOrders.filter(
    (workOrder) => workOrder.status === "Waiting on Parts",
  ).length;

  const duePMs = plans.filter((plan) => {
    if (!plan.isActive) {
      return false;
    }

    const status = getPMDateStatus(plan.nextDueDate);

    return status === "Due" || status === "Overdue";
  });

  const attentionWorkOrders = [
    ...emergencyWorkOrders,
    ...highPriorityWorkOrders.filter(
      (highOrder) =>
        !emergencyWorkOrders.some(
          (emergencyOrder) => emergencyOrder.id === highOrder.id,
        ),
    ),
  ];

  return (
    <main>
      <section className="mx-auto max-w-7xl">
        <header>
          <p className="text-sm font-semibold text-blue-700">
            Technician Workspace
          </p>

          <h1 className="mt-2 text-3xl font-bold text-slate-900">
            Good evening, {currentUser?.firstName || "Technician"}
          </h1>

          <p className="mt-2 text-slate-600">
            Your live maintenance workload across campus.
          </p>
        </header>

        {/* Metrics */}
        <section className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-5">
          <article className="rounded-xl border border-red-200 bg-white p-5 shadow-sm">
            <AlertTriangle size={21} className="text-red-600" />

            <p className="mt-3 text-sm text-slate-500">Emergencies</p>

            <p className="mt-1 text-3xl font-bold text-red-700">
              {emergencyWorkOrders.length}
            </p>
          </article>

          <article className="rounded-xl border border-blue-200 bg-white p-5 shadow-sm">
            <Play size={21} className="text-blue-700" />

            <p className="mt-3 text-sm text-slate-500">In Progress</p>

            <p className="mt-1 text-3xl font-bold text-blue-700">
              {inProgressCount}
            </p>
          </article>

          <article className="rounded-xl border border-amber-200 bg-white p-5 shadow-sm">
            <Package size={21} className="text-amber-700" />

            <p className="mt-3 text-sm text-slate-500">Waiting on Parts</p>

            <p className="mt-1 text-3xl font-bold text-amber-700">
              {waitingCount}
            </p>
          </article>

          <article className="rounded-xl border border-violet-200 bg-white p-5 shadow-sm">
            <CalendarClock size={21} className="text-violet-700" />

            <p className="mt-3 text-sm text-slate-500">PM Due</p>

            <p className="mt-1 text-3xl font-bold text-violet-700">
              {duePMs.length}
            </p>
          </article>

          <article className="rounded-xl border border-green-200 bg-white p-5 shadow-sm">
            <CheckCircle2 size={21} className="text-green-700" />

            <p className="mt-3 text-sm text-slate-500">Completed</p>

            <p className="mt-1 text-3xl font-bold text-green-700">
              {completedCount}
            </p>
          </article>
        </section>

        {/* Needs Attention */}
        <section className="mt-8">
          <div>
            <h2 className="text-xl font-semibold text-slate-900">
              Needs Attention
            </h2>

            <p className="mt-1 text-sm text-slate-500">
              Emergency and high-priority work.
            </p>
          </div>

          {attentionWorkOrders.length === 0 ? (
            <div className="mt-4 rounded-xl border border-dashed border-slate-300 bg-white p-8 text-center">
              <CheckCircle2 size={32} className="mx-auto text-green-600" />

              <p className="mt-3 font-semibold text-slate-900">
                Nothing urgent
              </p>

              <p className="mt-1 text-sm text-slate-500">
                No emergency or high-priority work orders.
              </p>
            </div>
          ) : (
            <div className="mt-4 grid gap-4 md:grid-cols-2">
              {attentionWorkOrders.map((workOrder) => (
                <article
                  key={workOrder.id}
                  className="rounded-xl border border-red-200 bg-white p-5 shadow-sm"
                >
                  <div className="flex items-start justify-between gap-3">
                    <span
                      className={`rounded-full px-3 py-1 text-xs font-semibold ${
                        workOrder.priority === "Emergency"
                          ? "bg-red-100 text-red-700"
                          : "bg-orange-100 text-orange-700"
                      }`}
                    >
                      {workOrder.priority}
                    </span>

                    <span className="text-xs font-semibold text-slate-400">
                      {workOrder.workOrderNumber}
                    </span>
                  </div>

                  <h3 className="mt-4 text-lg font-semibold text-slate-900">
                    {workOrder.title}
                  </h3>

                  <p className="mt-1 text-sm text-slate-600">
                    {workOrder.location}
                  </p>

                  <p className="mt-3 text-sm text-slate-500">
                    Assigned:{" "}
                    <span className="font-medium text-slate-700">
                      {workOrder.assignedTo || "Unassigned"}
                    </span>
                  </p>

                  <div className="mt-4 flex flex-wrap gap-2">
                    {!workOrder.assignedTo && (
                      <button
                        type="button"
                        onClick={() =>
                          assignWorkOrder(workOrder.id, technicianName)
                        }
                        className="inline-flex items-center gap-2 rounded-lg bg-blue-700 px-3 py-2 text-sm font-semibold text-white hover:bg-blue-800"
                      >
                        <UserRoundCheck size={16} />
                        Assign to Me
                      </button>
                    )}

                    <Link
                      to={`/work-orders/${workOrder.id}`}
                      className="rounded-lg border border-slate-300 px-3 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50"
                    >
                      View Work Order
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>

        {/* Main Work Area */}
        <section className="mt-8 grid gap-6 xl:grid-cols-3">
          {/* My Work */}
          <article className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm xl:col-span-2">
            <div className="flex items-center justify-between gap-4">
              <div>
                <h2 className="text-lg font-semibold text-slate-900">
                  Assigned to Me
                </h2>

                <p className="mt-1 text-sm text-slate-500">
                  Your active work orders.
                </p>
              </div>

              <span className="rounded-full bg-blue-100 px-3 py-1 text-sm font-semibold text-blue-700">
                {assignedToMe.length}
              </span>
            </div>

            {assignedToMe.length === 0 ? (
              <div className="mt-5 rounded-lg border border-dashed border-slate-300 p-8 text-center">
                <Wrench size={30} className="mx-auto text-slate-400" />

                <p className="mt-3 font-semibold text-slate-900">
                  No active assignments
                </p>
              </div>
            ) : (
              <div className="mt-5 space-y-4">
                {assignedToMe.map((workOrder) => (
                  <article
                    key={workOrder.id}
                    className="rounded-lg border border-slate-200 p-4"
                  >
                    <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                      <div>
                        <div className="flex flex-wrap items-center gap-2">
                          <p className="text-xs font-semibold uppercase tracking-wide text-blue-700">
                            {workOrder.workOrderNumber}
                          </p>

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

                      <div className="flex flex-wrap gap-2">
                        {workOrder.status !== "In Progress" && (
                          <button
                            type="button"
                            onClick={() =>
                              updateWorkOrderStatus(workOrder.id, "In Progress")
                            }
                            className="rounded-lg bg-blue-100 px-3 py-2 text-sm font-semibold text-blue-800 hover:bg-blue-200"
                          >
                            Start
                          </button>
                        )}

                        <Link
                          to={`/work-orders/${workOrder.id}`}
                          className="rounded-lg border border-slate-300 px-3 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50"
                        >
                          Open
                        </Link>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </article>

          <div className="space-y-6">
            {/* Unassigned */}
            <article className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-lg font-semibold text-slate-900">
                    Open Queue
                  </h2>

                  <p className="mt-1 text-sm text-slate-500">
                    Unassigned work.
                  </p>
                </div>

                <Clock3 size={20} className="text-slate-400" />
              </div>

              <div className="mt-4 space-y-4">
                {unassignedWorkOrders.length === 0 ? (
                  <p className="text-sm text-slate-500">
                    No unassigned work orders.
                  </p>
                ) : (
                  unassignedWorkOrders.slice(0, 5).map((workOrder) => (
                    <div
                      key={workOrder.id}
                      className="border-b border-slate-100 pb-4 last:border-0 last:pb-0"
                    >
                      <p className="font-medium text-slate-900">
                        {workOrder.title}
                      </p>

                      <p className="mt-1 text-sm text-slate-500">
                        {workOrder.location}
                      </p>

                      <button
                        type="button"
                        onClick={() =>
                          assignWorkOrder(workOrder.id, technicianName)
                        }
                        className="mt-2 text-sm font-semibold text-blue-700 hover:text-blue-800"
                      >
                        Assign to Me →
                      </button>
                    </div>
                  ))
                )}
              </div>
            </article>

            {/* PM */}
            <article className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
              <h2 className="text-lg font-semibold text-slate-900">
                Preventive Maintenance
              </h2>

              <p className="mt-1 text-sm text-slate-500">
                Due and overdue PM work.
              </p>

              <div className="mt-4 space-y-4">
                {duePMs.length === 0 ? (
                  <p className="text-sm text-slate-500">
                    No PMs currently due.
                  </p>
                ) : (
                  duePMs.slice(0, 5).map((plan) => {
                    const status = getPMDateStatus(plan.nextDueDate);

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
                              Due {plan.nextDueDate}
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
                  })
                )}
              </div>
            </article>
          </div>
        </section>
      </section>
    </main>
  );
}

export default TechnicianDashboard;
