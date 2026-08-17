import { useState, type FormEvent } from "react";
import {
  ArrowLeft,
  Boxes,
  CheckCircle2,
  Clock3,
  MessageSquarePlus,
  Package,
  Play,
  Plus,
  UserRoundCheck,
  Wrench,
} from "lucide-react";
import { Link, useParams } from "react-router-dom";

import { useAssets } from "../hooks/useAssets";
import { useAuth } from "../hooks/useAuth";
import { useWorkOrders } from "../hooks/useWorkOrders";
import type { WorkOrderPriority, WorkOrderStatus } from "../types/workOrder";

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

function getStatusClasses(status: WorkOrderStatus) {
  switch (status) {
    case "Open":
      return "bg-slate-100 text-slate-700";

    case "In Progress":
      return "bg-blue-100 text-blue-700";

    case "Waiting on Parts":
      return "bg-amber-100 text-amber-700";

    case "Completed":
      return "bg-green-100 text-green-700";

    case "Cancelled":
      return "bg-red-100 text-red-700";
  }
}

function WorkOrderDetails() {
  const { workOrderId } = useParams();

  const { currentUser } = useAuth();
  const { getAssetById } = useAssets();

  const {
    getWorkOrderById,
    updateWorkOrderStatus,
    assignWorkOrder,
    addWorkOrderNote,
    addLaborEntry,
    addPart,
  } = useWorkOrders();

  const workOrder = workOrderId ? getWorkOrderById(workOrderId) : undefined;

  const [note, setNote] = useState("");
  const [laborHours, setLaborHours] = useState("");
  const [laborNotes, setLaborNotes] = useState("");

  const [partName, setPartName] = useState("");
  const [partQuantity, setPartQuantity] = useState("1");
  const [partCost, setPartCost] = useState("");

  if (!workOrder) {
    return (
      <main className="mx-auto max-w-5xl">
        <Link
          to="/work-orders"
          className="inline-flex items-center gap-2 text-sm font-medium text-blue-700 hover:text-blue-800"
        >
          <ArrowLeft size={18} />
          Back to work orders
        </Link>

        <div className="mt-6 rounded-xl border border-slate-200 bg-white p-8 shadow-sm">
          <h1 className="text-2xl font-bold text-slate-900">
            Work order not found
          </h1>

          <p className="mt-2 text-slate-600">
            This work order may have been removed or the URL is invalid.
          </p>
        </div>
      </main>
    );
  }

  /*
   * Safe values for event handlers.
   *
   * TypeScript sometimes loses its workOrder narrowing inside
   * nested callback functions. Capturing the ID here prevents
   * "workOrder is possibly undefined" errors.
   */
  const workOrderIdToUse = workOrder.id;

  const linkedAsset = workOrder.assetId
    ? getAssetById(workOrder.assetId)
    : undefined;

  const technicianName = currentUser
    ? `${currentUser.firstName} ${currentUser.lastName}`
    : "Technician";

  const totalLaborHours = workOrder.laborEntries.reduce(
    (total, entry) => total + entry.hours,
    0,
  );

  const totalPartsCost = workOrder.parts.reduce(
    (total, part) => total + (part.unitCost ?? 0) * part.quantity,
    0,
  );

  function handleAssignToMe() {
    assignWorkOrder(workOrderIdToUse, technicianName);
  }

  function handleStartWork() {
    updateWorkOrderStatus(workOrderIdToUse, "In Progress");
  }

  function handleWaitingOnParts() {
    updateWorkOrderStatus(workOrderIdToUse, "Waiting on Parts");
  }

  function handleCompleteWork() {
    updateWorkOrderStatus(workOrderIdToUse, "Completed");
  }

  function handleReopenWork() {
    updateWorkOrderStatus(workOrderIdToUse, "Open");
  }

  function handleAddNote(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const trimmedNote = note.trim();

    if (!trimmedNote) {
      return;
    }

    addWorkOrderNote(workOrderIdToUse, {
      id: crypto.randomUUID(),
      author: technicianName,
      message: trimmedNote,
      createdAt: new Date().toISOString(),
    });

    setNote("");
  }

  function handleAddLabor(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const hours = Number(laborHours);

    if (!Number.isFinite(hours) || hours <= 0) {
      return;
    }

    addLaborEntry(workOrderIdToUse, {
      id: crypto.randomUUID(),
      technician: technicianName,
      hours,
      date: new Date().toISOString(),
      notes: laborNotes.trim() || undefined,
    });

    setLaborHours("");
    setLaborNotes("");
  }

  function handleAddPart(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const trimmedPartName = partName.trim();
    const quantity = Number(partQuantity);
    const unitCost = Number(partCost);

    if (!trimmedPartName || !Number.isFinite(quantity) || quantity <= 0) {
      return;
    }

    addPart(workOrderIdToUse, {
      id: crypto.randomUUID(),
      name: trimmedPartName,
      quantity,
      unitCost:
        partCost.trim() && Number.isFinite(unitCost) && unitCost >= 0
          ? unitCost
          : undefined,
    });

    setPartName("");
    setPartQuantity("1");
    setPartCost("");
  }

  return (
    <main className="mx-auto max-w-7xl">
      <Link
        to="/work-orders"
        className="inline-flex items-center gap-2 text-sm font-medium text-blue-700 hover:text-blue-800"
      >
        <ArrowLeft size={18} />
        Back to work orders
      </Link>

      {/* Header */}
      <header className="mt-5 flex flex-col gap-5 lg:flex-row lg:items-start lg:justify-between">
        <div>
          <p className="text-sm font-semibold text-blue-700">
            {workOrder.workOrderNumber}
          </p>

          <h1 className="mt-2 text-3xl font-bold text-slate-900">
            {workOrder.title}
          </h1>

          <p className="mt-2 text-slate-600">{workOrder.location}</p>
        </div>

        <div className="flex flex-wrap gap-2">
          <span
            className={`rounded-full px-4 py-2 text-sm font-semibold ${getPriorityClasses(
              workOrder.priority,
            )}`}
          >
            {workOrder.priority}
          </span>

          <span
            className={`rounded-full px-4 py-2 text-sm font-semibold ${getStatusClasses(
              workOrder.status,
            )}`}
          >
            {workOrder.status}
          </span>
        </div>
      </header>

      {/* Quick Actions */}
      <section className="mt-6 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        {!workOrder.assignedTo && (
          <button
            type="button"
            onClick={handleAssignToMe}
            className="inline-flex min-h-20 items-center justify-center gap-3 rounded-xl border border-blue-200 bg-white p-4 font-semibold text-blue-700 shadow-sm transition hover:bg-blue-50"
          >
            <UserRoundCheck size={21} />
            Assign to Me
          </button>
        )}

        {workOrder.status !== "In Progress" &&
          workOrder.status !== "Completed" && (
            <button
              type="button"
              onClick={handleStartWork}
              className="inline-flex min-h-20 items-center justify-center gap-3 rounded-xl bg-blue-700 p-4 font-semibold text-white shadow-sm transition hover:bg-blue-800"
            >
              <Play size={21} />
              Start Work
            </button>
          )}

        {workOrder.status !== "Waiting on Parts" &&
          workOrder.status !== "Completed" && (
            <button
              type="button"
              onClick={handleWaitingOnParts}
              className="inline-flex min-h-20 items-center justify-center gap-3 rounded-xl border border-amber-200 bg-amber-50 p-4 font-semibold text-amber-800 transition hover:bg-amber-100"
            >
              <Package size={21} />
              Waiting on Parts
            </button>
          )}

        {workOrder.status !== "Completed" ? (
          <button
            type="button"
            onClick={handleCompleteWork}
            className="inline-flex min-h-20 items-center justify-center gap-3 rounded-xl border border-green-200 bg-green-50 p-4 font-semibold text-green-800 transition hover:bg-green-100"
          >
            <CheckCircle2 size={21} />
            Complete
          </button>
        ) : (
          <button
            type="button"
            onClick={handleReopenWork}
            className="inline-flex min-h-20 items-center justify-center gap-3 rounded-xl border border-slate-300 bg-white p-4 font-semibold text-slate-700 transition hover:bg-slate-50"
          >
            <Wrench size={21} />
            Reopen Work Order
          </button>
        )}
      </section>

      {/* Main Information */}
      <section className="mt-6 grid gap-6 lg:grid-cols-3">
        <article className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm lg:col-span-2">
          <h2 className="text-lg font-semibold text-slate-900">
            Work Description
          </h2>

          <p className="mt-4 whitespace-pre-wrap leading-7 text-slate-700">
            {workOrder.description}
          </p>

          <div className="mt-6 grid gap-5 border-t border-slate-100 pt-6 sm:grid-cols-2">
            <div>
              <p className="text-sm text-slate-500">Requested by</p>

              <p className="mt-1 font-medium text-slate-900">
                {workOrder.requestedBy}
              </p>
            </div>

            <div>
              <p className="text-sm text-slate-500">Assigned to</p>

              <p className="mt-1 font-medium text-slate-900">
                {workOrder.assignedTo || "Unassigned"}
              </p>
            </div>

            <div>
              <p className="text-sm text-slate-500">Created</p>

              <p className="mt-1 font-medium text-slate-900">
                {new Date(workOrder.createdAt).toLocaleString()}
              </p>
            </div>

            <div>
              <p className="text-sm text-slate-500">Due date</p>

              <p className="mt-1 font-medium text-slate-900">
                {workOrder.dueDate || "Not scheduled"}
              </p>
            </div>

            {workOrder.startedAt && (
              <div>
                <p className="text-sm text-slate-500">Started</p>

                <p className="mt-1 font-medium text-slate-900">
                  {new Date(workOrder.startedAt).toLocaleString()}
                </p>
              </div>
            )}

            {workOrder.completedAt && (
              <div>
                <p className="text-sm text-slate-500">Completed</p>

                <p className="mt-1 font-medium text-green-700">
                  {new Date(workOrder.completedAt).toLocaleString()}
                </p>
              </div>
            )}
          </div>
        </article>

        {/* Asset */}
        <article className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="flex items-center gap-3">
            <Wrench size={20} className="text-blue-700" />

            <h2 className="text-lg font-semibold text-slate-900">Asset</h2>
          </div>

          {linkedAsset ? (
            <div className="mt-5">
              <p className="text-xs font-semibold uppercase tracking-wide text-blue-700">
                {linkedAsset.assetTag}
              </p>

              <p className="mt-1 font-semibold text-slate-900">
                {linkedAsset.name}
              </p>

              <p className="mt-2 text-sm text-slate-500">
                {linkedAsset.building}

                {linkedAsset.room ? ` · ${linkedAsset.room}` : ""}
              </p>

              <Link
                to={`/assets/${linkedAsset.id}`}
                className="mt-4 inline-flex font-semibold text-blue-700 hover:text-blue-800"
              >
                View Asset →
              </Link>
            </div>
          ) : (
            <p className="mt-4 text-sm text-slate-500">
              No asset is linked to this work order.
            </p>
          )}
        </article>
      </section>

      {/* Notes / Labor / Parts */}
      <section className="mt-6 grid gap-6 xl:grid-cols-3">
        {/* Notes */}
        <article className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="flex items-center gap-3">
            <MessageSquarePlus size={20} className="text-blue-700" />

            <div>
              <h2 className="text-lg font-semibold text-slate-900">Notes</h2>

              <p className="text-sm text-slate-500">Technician updates</p>
            </div>
          </div>

          <form onSubmit={handleAddNote} className="mt-5">
            <textarea
              value={note}
              onChange={(event) => setNote(event.target.value)}
              rows={3}
              placeholder="Add technician note..."
              className="w-full resize-none rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
            />

            <button
              type="submit"
              className="mt-3 inline-flex items-center gap-2 rounded-lg bg-blue-700 px-4 py-2.5 text-sm font-semibold text-white hover:bg-blue-800"
            >
              <Plus size={17} />
              Add Note
            </button>
          </form>

          <div className="mt-6 space-y-3">
            {workOrder.notes.length === 0 ? (
              <p className="text-sm text-slate-500">
                No notes have been added yet.
              </p>
            ) : (
              workOrder.notes.map((item) => (
                <div key={item.id} className="rounded-lg bg-slate-50 p-4">
                  <p className="text-sm leading-6 text-slate-700">
                    {item.message}
                  </p>

                  <p className="mt-2 text-xs text-slate-500">
                    {item.author} · {new Date(item.createdAt).toLocaleString()}
                  </p>
                </div>
              ))
            )}
          </div>
        </article>

        {/* Labor */}
        <article className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="flex items-center gap-3">
            <Clock3 size={20} className="text-blue-700" />

            <div>
              <h2 className="text-lg font-semibold text-slate-900">Labor</h2>

              <p className="text-sm text-slate-500">
                {totalLaborHours.toFixed(1)} total hours
              </p>
            </div>
          </div>

          <form onSubmit={handleAddLabor} className="mt-5 space-y-3">
            <input
              type="number"
              min="0.1"
              step="0.1"
              value={laborHours}
              onChange={(event) => setLaborHours(event.target.value)}
              placeholder="Hours"
              className="w-full rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
            />

            <input
              value={laborNotes}
              onChange={(event) => setLaborNotes(event.target.value)}
              placeholder="Work performed"
              className="w-full rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
            />

            <button
              type="submit"
              className="inline-flex items-center gap-2 rounded-lg bg-blue-700 px-4 py-2.5 text-sm font-semibold text-white hover:bg-blue-800"
            >
              <Plus size={17} />
              Log Labor
            </button>
          </form>

          <div className="mt-6 space-y-3">
            {workOrder.laborEntries.length === 0 ? (
              <p className="text-sm text-slate-500">
                No labor has been logged yet.
              </p>
            ) : (
              workOrder.laborEntries.map((entry) => (
                <div key={entry.id} className="rounded-lg bg-slate-50 p-4">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="font-semibold text-slate-900">
                        {entry.hours} hr
                        {entry.hours === 1 ? "" : "s"}
                      </p>

                      <p className="mt-1 text-sm text-slate-600">
                        {entry.technician}
                      </p>
                    </div>

                    <p className="text-xs text-slate-500">
                      {new Date(entry.date).toLocaleDateString()}
                    </p>
                  </div>

                  {entry.notes && (
                    <p className="mt-2 text-sm leading-6 text-slate-500">
                      {entry.notes}
                    </p>
                  )}
                </div>
              ))
            )}
          </div>
        </article>

        {/* Parts */}
        <article className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="flex items-center gap-3">
            <Boxes size={20} className="text-blue-700" />

            <div>
              <h2 className="text-lg font-semibold text-slate-900">Parts</h2>

              <p className="text-sm text-slate-500">
                ${totalPartsCost.toFixed(2)} recorded
              </p>
            </div>
          </div>

          <form onSubmit={handleAddPart} className="mt-5 space-y-3">
            <input
              value={partName}
              onChange={(event) => setPartName(event.target.value)}
              placeholder="Part name"
              className="w-full rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
            />

            <div className="grid grid-cols-2 gap-3">
              <input
                type="number"
                min="1"
                value={partQuantity}
                onChange={(event) => setPartQuantity(event.target.value)}
                placeholder="Quantity"
                className="w-full rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
              />

              <input
                type="number"
                min="0"
                step="0.01"
                value={partCost}
                onChange={(event) => setPartCost(event.target.value)}
                placeholder="Unit cost"
                className="w-full rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
              />
            </div>

            <button
              type="submit"
              className="inline-flex items-center gap-2 rounded-lg bg-blue-700 px-4 py-2.5 text-sm font-semibold text-white hover:bg-blue-800"
            >
              <Plus size={17} />
              Add Part
            </button>
          </form>

          <div className="mt-6 space-y-3">
            {workOrder.parts.length === 0 ? (
              <p className="text-sm text-slate-500">
                No parts have been recorded yet.
              </p>
            ) : (
              workOrder.parts.map((part) => (
                <div key={part.id} className="rounded-lg bg-slate-50 p-4">
                  <div className="flex justify-between gap-3">
                    <div>
                      <p className="font-semibold text-slate-900">
                        {part.name}
                      </p>

                      <p className="mt-1 text-sm text-slate-500">
                        Quantity: {part.quantity}
                      </p>
                    </div>

                    {part.unitCost !== undefined && (
                      <div className="text-right">
                        <p className="font-medium text-slate-700">
                          ${(part.unitCost * part.quantity).toFixed(2)}
                        </p>

                        <p className="text-xs text-slate-500">
                          ${part.unitCost.toFixed(2)} each
                        </p>
                      </div>
                    )}
                  </div>
                </div>
              ))
            )}
          </div>
        </article>
      </section>
    </main>
  );
}

export default WorkOrderDetails;
