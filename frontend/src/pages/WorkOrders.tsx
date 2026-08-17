import {
  AlertTriangle,
  CheckCircle2,
  Clock3,
  Package,
  Play,
  Search,
  UserRoundCheck,
  Wrench,
} from "lucide-react";
import { useMemo, useState } from "react";
import { Link } from "react-router-dom";

import { useWorkOrders } from "../hooks/useWorkOrders";
import type {
  WorkOrder,
  WorkOrderPriority,
  WorkOrderStatus,
} from "../types/workOrder";

const boardColumns: {
  title: string;
  status: WorkOrderStatus;
  icon: typeof Wrench;
}[] = [
  {
    title: "Open",
    status: "Open",
    icon: Clock3,
  },
  {
    title: "In Progress",
    status: "In Progress",
    icon: Play,
  },
  {
    title: "Waiting on Parts",
    status: "Waiting on Parts",
    icon: Package,
  },
  {
    title: "Completed",
    status: "Completed",
    icon: CheckCircle2,
  },
];

function getPriorityClasses(priority: WorkOrderPriority) {
  switch (priority) {
    case "Emergency":
      return "bg-red-100 text-red-700";
    case "High":
      return "bg-orange-100 text-orange-700";
    case "Medium":
      return "bg-amber-100 text-amber-700";
    case "Low":
      return "bg-green-100 text-green-700";
  }
}

function WorkOrderCard({ workOrder }: { workOrder: WorkOrder }) {
  const { assignWorkOrder, updateWorkOrderStatus } = useWorkOrders();

  return (
    <article className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
      <div className="flex items-start justify-between gap-3">
        <p className="text-xs font-semibold uppercase tracking-wide text-blue-700">
          {workOrder.workOrderNumber}
        </p>

        <span
          className={`rounded-full px-2.5 py-1 text-xs font-semibold ${getPriorityClasses(
            workOrder.priority,
          )}`}
        >
          {workOrder.priority}
        </span>
      </div>

      <Link
        to={`/work-orders/${workOrder.id}`}
        className="mt-3 block font-semibold text-slate-900 hover:text-blue-700"
      >
        {workOrder.title}
      </Link>

      <p className="mt-2 line-clamp-2 text-sm leading-6 text-slate-600">
        {workOrder.description}
      </p>

      <p className="mt-3 text-sm text-slate-500">{workOrder.location}</p>

      <div className="mt-4 border-t border-slate-100 pt-3">
        <p className="text-xs text-slate-500">Assigned to</p>

        <p className="mt-1 text-sm font-medium text-slate-900">
          {workOrder.assignedTo || "Unassigned"}
        </p>
      </div>

      <div className="mt-4 flex flex-wrap gap-2">
        {!workOrder.assignedTo && (
          <button
            type="button"
            onClick={() => assignWorkOrder(workOrder.id, "Aaron")}
            className="inline-flex items-center gap-1.5 rounded-lg border border-blue-300 px-3 py-2 text-xs font-medium text-blue-700 hover:bg-blue-50"
          >
            <UserRoundCheck size={15} />
            Assign to Me
          </button>
        )}

        {workOrder.status !== "Open" && (
          <button
            type="button"
            onClick={() => updateWorkOrderStatus(workOrder.id, "Open")}
            className="rounded-lg border border-slate-300 px-3 py-2 text-xs font-medium text-slate-700"
          >
            Open
          </button>
        )}

        {workOrder.status !== "In Progress" && (
          <button
            type="button"
            onClick={() => updateWorkOrderStatus(workOrder.id, "In Progress")}
            className="rounded-lg bg-blue-100 px-3 py-2 text-xs font-medium text-blue-800"
          >
            Start
          </button>
        )}

        {workOrder.status !== "Waiting on Parts" && (
          <button
            type="button"
            onClick={() =>
              updateWorkOrderStatus(workOrder.id, "Waiting on Parts")
            }
            className="rounded-lg bg-amber-100 px-3 py-2 text-xs font-medium text-amber-800"
          >
            Waiting
          </button>
        )}

        {workOrder.status !== "Completed" && (
          <button
            type="button"
            onClick={() => updateWorkOrderStatus(workOrder.id, "Completed")}
            className="rounded-lg bg-green-100 px-3 py-2 text-xs font-medium text-green-800"
          >
            Complete
          </button>
        )}
      </div>
    </article>
  );
}

function WorkOrders() {
  const { workOrders } = useWorkOrders();

  const [searchTerm, setSearchTerm] = useState("");

  const filteredWorkOrders = useMemo(() => {
    const search = searchTerm.trim().toLowerCase();

    if (!search) {
      return workOrders;
    }

    return workOrders.filter((workOrder) =>
      [
        workOrder.workOrderNumber,
        workOrder.title,
        workOrder.description,
        workOrder.location,
        workOrder.assignedTo,
      ]
        .filter(Boolean)
        .some((value) => value?.toLowerCase().includes(search)),
    );
  }, [searchTerm, workOrders]);

  const emergencyCount = workOrders.filter(
    (workOrder) =>
      workOrder.priority === "Emergency" && workOrder.status !== "Completed",
  ).length;

  const activeCount = workOrders.filter(
    (workOrder) =>
      workOrder.status !== "Completed" && workOrder.status !== "Cancelled",
  ).length;

  const completedCount = workOrders.filter(
    (workOrder) => workOrder.status === "Completed",
  ).length;

  return (
    <main className="min-h-screen bg-slate-100">
      <section className="mx-auto max-w-[1600px]">
        <header>
          <p className="text-sm font-semibold text-blue-700">
            Corrective Maintenance
          </p>

          <h1 className="mt-2 text-3xl font-bold text-slate-900">
            Work Orders
          </h1>

          <p className="mt-2 text-slate-600">
            Assign, track, and complete maintenance work across campus.
          </p>
        </header>

        <section className="mt-8 grid gap-4 sm:grid-cols-3">
          <article className="rounded-xl border border-red-200 bg-white p-5 shadow-sm">
            <AlertTriangle size={21} className="text-red-600" />
            <p className="mt-3 text-sm text-slate-500">Emergency</p>
            <p className="mt-1 text-3xl font-bold text-red-700">
              {emergencyCount}
            </p>
          </article>

          <article className="rounded-xl border border-blue-200 bg-white p-5 shadow-sm">
            <Wrench size={21} className="text-blue-700" />
            <p className="mt-3 text-sm text-slate-500">Active Work Orders</p>
            <p className="mt-1 text-3xl font-bold text-blue-700">
              {activeCount}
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

        <label className="relative mt-8 block max-w-xl">
          <Search
            size={19}
            className="pointer-events-none absolute left-3 top-3.5 text-slate-400"
          />

          <input
            type="search"
            value={searchTerm}
            onChange={(event) => setSearchTerm(event.target.value)}
            placeholder="Search work orders..."
            className="w-full rounded-lg border border-slate-300 bg-white py-3 pl-10 pr-4 outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
          />
        </label>

        <section className="mt-6 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          {boardColumns.map((column) => {
            const Icon = column.icon;

            const columnWorkOrders = filteredWorkOrders.filter(
              (workOrder) => workOrder.status === column.status,
            );

            return (
              <section
                key={column.status}
                className="rounded-xl bg-slate-200/70 p-4"
              >
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2">
                    <Icon size={18} className="text-slate-600" />

                    <h2 className="font-semibold text-slate-900">
                      {column.title}
                    </h2>
                  </div>

                  <span className="rounded-full bg-white px-2.5 py-1 text-xs font-semibold text-slate-700">
                    {columnWorkOrders.length}
                  </span>
                </div>

                <div className="mt-4 space-y-3">
                  {columnWorkOrders.length === 0 ? (
                    <div className="rounded-lg border border-dashed border-slate-300 bg-white/60 p-5 text-center text-sm text-slate-500">
                      No work orders
                    </div>
                  ) : (
                    columnWorkOrders.map((workOrder) => (
                      <WorkOrderCard key={workOrder.id} workOrder={workOrder} />
                    ))
                  )}
                </div>
              </section>
            );
          })}
        </section>
      </section>
    </main>
  );
}

export default WorkOrders;
