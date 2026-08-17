import { useState } from "react";
import {
  ArrowLeft,
  Calendar,
  CheckCircle2,
  Clock3,
  Trash2,
  Wrench,
} from "lucide-react";
import { Link, useNavigate, useParams } from "react-router-dom";

import { useAssets } from "../hooks/useAssets";
import { useAuth } from "../hooks/useAuth";
import { usePM } from "../hooks/usePM";
import type { PMChecklistItem } from "../types/preventiveMaintenance";
import { getPMDateStatus } from "../utils/pmDates";

function PMDetails() {
  const navigate = useNavigate();
  const { planId } = useParams();

  const { currentUser } = useAuth();
  const { getAssetById } = useAssets();
  const { getPlanById, deletePlan, completePlan, completionRecords } = usePM();

  const plan = planId ? getPlanById(planId) : undefined;
  const asset = plan ? getAssetById(plan.assetId) : undefined;

  const [checklist, setChecklist] = useState<PMChecklistItem[]>(
    () => plan?.checklist.map((item) => ({ ...item })) ?? [],
  );
  const [notes, setNotes] = useState("");

  if (!plan) {
    return (
      <main className="min-h-screen bg-slate-100">
        <section className="mx-auto max-w-5xl">
          <Link
            to="/preventive-maintenance"
            className="inline-flex items-center gap-2 text-sm font-medium text-blue-700"
          >
            <ArrowLeft size={18} />
            Back to preventive maintenance
          </Link>

          <div className="mt-6 rounded-xl border border-slate-200 bg-white p-8 shadow-sm">
            <h1 className="text-2xl font-bold text-slate-900">
              PM plan not found
            </h1>

            <p className="mt-2 text-slate-600">
              This preventive-maintenance plan may have been removed.
            </p>
          </div>
        </section>
      </main>
    );
  }

  const planIdToUse = plan.id;
  const planTitle = plan.title;
  const dateStatus = getPMDateStatus(plan.nextDueDate);

  const records = completionRecords
    .filter((record) => record.planId === plan.id)
    .sort(
      (a, b) =>
        new Date(b.completedAt).getTime() - new Date(a.completedAt).getTime(),
    );

  const allItemsCompleted =
    checklist.length > 0 && checklist.every((item) => item.completed);

  function toggleChecklistItem(itemId: string) {
    setChecklist((currentChecklist) =>
      currentChecklist.map((item) =>
        item.id === itemId ? { ...item, completed: !item.completed } : item,
      ),
    );
  }

  function handleComplete() {
    if (!allItemsCompleted || !plan) {
      return;
    }

    completePlan({
      planId: plan.id,
      completedBy: currentUser
        ? `${currentUser.firstName} ${currentUser.lastName}`
        : "Unknown User",
      notes,
      checklist,
    });

    setChecklist(
      plan.checklist.map((item) => ({
        ...item,
        completed: false,
      })),
    );

    setNotes("");
  }

  function handleDelete() {
    const shouldDelete = window.confirm(
      `Delete ${planTitle}? This cannot be undone.`,
    );

    if (!shouldDelete) {
      return;
    }

    deletePlan(planIdToUse);
    navigate("/preventive-maintenance");
  }

  return (
    <main className="min-h-screen bg-slate-100">
      <section className="mx-auto max-w-6xl">
        <Link
          to="/preventive-maintenance"
          className="inline-flex items-center gap-2 text-sm font-medium text-blue-700 hover:text-blue-800"
        >
          <ArrowLeft size={18} />
          Back to preventive maintenance
        </Link>

        <header className="mt-5 flex flex-col gap-5 lg:flex-row lg:items-start lg:justify-between">
          <div>
            <p className="text-sm font-semibold text-blue-700">
              {plan.frequency} PM
            </p>

            <h1 className="mt-2 text-3xl font-bold text-slate-900">
              {plan.title}
            </h1>

            <p className="mt-2 text-slate-600">
              {asset?.name ?? "Asset not found"}
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <span className="rounded-full bg-amber-100 px-4 py-2 text-sm font-semibold text-amber-700">
              {dateStatus}
            </span>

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
              PM Checklist
            </h2>

            <div className="mt-5 space-y-3">
              {checklist.map((item) => (
                <label
                  key={item.id}
                  className="flex cursor-pointer items-start gap-3 rounded-lg border border-slate-200 p-4 hover:bg-slate-50"
                >
                  <input
                    type="checkbox"
                    checked={item.completed}
                    onChange={() => toggleChecklistItem(item.id)}
                    className="mt-1 h-5 w-5"
                  />

                  <span
                    className={
                      item.completed
                        ? "text-slate-500 line-through"
                        : "text-slate-800"
                    }
                  >
                    {item.label}
                  </span>
                </label>
              ))}
            </div>

            <label className="mt-6 block">
              <span className="text-sm font-medium text-slate-700">
                Completion notes
              </span>

              <textarea
                value={notes}
                onChange={(event) => setNotes(event.target.value)}
                rows={4}
                placeholder="Record readings, repairs, parts used, or follow-up needs..."
                className="mt-2 w-full resize-none rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
              />
            </label>

            <button
              type="button"
              disabled={!allItemsCompleted}
              onClick={handleComplete}
              className="mt-5 inline-flex items-center gap-2 rounded-lg bg-green-700 px-5 py-3 font-medium text-white hover:bg-green-800 disabled:cursor-not-allowed disabled:bg-slate-300"
            >
              <CheckCircle2 size={19} />
              Complete PM
            </button>
          </article>

          <aside className="space-y-6">
            <article className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
              <h2 className="text-lg font-semibold text-slate-900">Schedule</h2>

              <div className="mt-5 space-y-4">
                <div className="flex gap-3">
                  <Calendar className="shrink-0 text-slate-400" size={19} />

                  <div>
                    <p className="text-sm text-slate-500">Next due</p>
                    <p className="font-medium text-slate-900">
                      {plan.nextDueDate}
                    </p>
                  </div>
                </div>

                <div className="flex gap-3">
                  <Clock3 className="shrink-0 text-slate-400" size={19} />

                  <div>
                    <p className="text-sm text-slate-500">Estimated time</p>
                    <p className="font-medium text-slate-900">
                      {plan.estimatedMinutes
                        ? `${plan.estimatedMinutes} minutes`
                        : "Not entered"}
                    </p>
                  </div>
                </div>

                <div className="flex gap-3">
                  <Wrench className="shrink-0 text-slate-400" size={19} />

                  <div>
                    <p className="text-sm text-slate-500">Assigned to</p>
                    <p className="font-medium text-slate-900">
                      {plan.assignedTo || "Unassigned"}
                    </p>
                  </div>
                </div>
              </div>
            </article>

            <article className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
              <h2 className="text-lg font-semibold text-slate-900">
                Description
              </h2>

              <p className="mt-4 leading-7 text-slate-600">
                {plan.description || "No description entered."}
              </p>
            </article>
          </aside>
        </section>

        <section className="mt-6 rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="text-lg font-semibold text-slate-900">
            Completion History
          </h2>

          {records.length === 0 ? (
            <p className="mt-4 text-slate-500">
              This PM plan has not been completed yet.
            </p>
          ) : (
            <div className="mt-5 space-y-4">
              {records.map((record) => (
                <article
                  key={record.id}
                  className="rounded-lg border border-slate-200 p-4"
                >
                  <p className="font-medium text-slate-900">
                    Completed by {record.completedBy}
                  </p>

                  <p className="mt-1 text-sm text-slate-500">
                    {new Date(record.completedAt).toLocaleString()}
                  </p>

                  {record.notes && (
                    <p className="mt-3 text-sm text-slate-700">
                      {record.notes}
                    </p>
                  )}
                </article>
              ))}
            </div>
          )}
        </section>
      </section>
    </main>
  );
}

export default PMDetails;
