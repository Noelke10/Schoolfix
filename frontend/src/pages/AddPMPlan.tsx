import { useState, type FormEvent } from "react";
import { ArrowLeft, Plus, Save, Trash2 } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";

import { useAssets } from "../hooks/useAssets";
import { usePM } from "../hooks/usePM";
import type {
  PMFrequency,
  PreventiveMaintenancePlan,
} from "../types/preventiveMaintenance";

const frequencies: PMFrequency[] = [
  "Weekly",
  "Monthly",
  "Quarterly",
  "Semiannually",
  "Annually",
];

function AddPMPlan() {
  const navigate = useNavigate();
  const { assets } = useAssets();
  const { addPlan } = usePM();

  const [assetId, setAssetId] = useState(assets[0]?.id ?? "");
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [frequency, setFrequency] = useState<PMFrequency>("Monthly");
  const [assignedTo, setAssignedTo] = useState("Aaron");
  const [nextDueDate, setNextDueDate] = useState("");
  const [estimatedMinutes, setEstimatedMinutes] = useState("30");
  const [checklistItems, setChecklistItems] = useState([""]);

  function updateChecklistItem(index: number, value: string) {
    setChecklistItems((currentItems) =>
      currentItems.map((item, itemIndex) =>
        itemIndex === index ? value : item,
      ),
    );
  }

  function addChecklistItem() {
    setChecklistItems((currentItems) => [...currentItems, ""]);
  }

  function removeChecklistItem(index: number) {
    setChecklistItems((currentItems) =>
      currentItems.filter((_, itemIndex) => itemIndex !== index),
    );
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const validChecklistItems = checklistItems
      .map((item) => item.trim())
      .filter(Boolean);

    if (
      !assetId ||
      !title.trim() ||
      !nextDueDate ||
      validChecklistItems.length === 0
    ) {
      return;
    }

    const newPlan: PreventiveMaintenancePlan = {
      id: crypto.randomUUID(),
      assetId,
      title: title.trim(),
      description: description.trim() || undefined,
      frequency,
      assignedTo: assignedTo.trim() || undefined,
      nextDueDate,
      estimatedMinutes: estimatedMinutes ? Number(estimatedMinutes) : undefined,
      checklist: validChecklistItems.map((label) => ({
        id: crypto.randomUUID(),
        label,
        completed: false,
      })),
      isActive: true,
      createdAt: new Date().toISOString(),
    };

    addPlan(newPlan);
    navigate(`/preventive-maintenance/${newPlan.id}`);
  }

  return (
    <main className="min-h-screen bg-slate-100">
      <section className="mx-auto max-w-5xl">
        <Link
          to="/preventive-maintenance"
          className="inline-flex items-center gap-2 text-sm font-medium text-blue-700 hover:text-blue-800"
        >
          <ArrowLeft size={18} />
          Back to preventive maintenance
        </Link>

        <header className="mt-5">
          <p className="text-sm font-semibold text-blue-700">
            Preventive Maintenance
          </p>

          <h1 className="mt-2 text-3xl font-bold text-slate-900">
            Create PM Plan
          </h1>

          <p className="mt-2 text-slate-600">
            Attach a recurring inspection or service plan to an asset.
          </p>
        </header>

        <form onSubmit={handleSubmit} className="mt-8 space-y-6">
          <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
            <h2 className="text-lg font-semibold text-slate-900">
              Plan details
            </h2>

            <div className="mt-5 grid gap-5 md:grid-cols-2">
              <label className="block md:col-span-2">
                <span className="text-sm font-medium text-slate-700">
                  Asset *
                </span>

                <select
                  required
                  value={assetId}
                  onChange={(event) => setAssetId(event.target.value)}
                  className="mt-2 w-full rounded-lg border border-slate-300 bg-white px-4 py-3 outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
                >
                  {assets.length === 0 && (
                    <option value="">No assets available</option>
                  )}

                  {assets.map((asset) => (
                    <option key={asset.id} value={asset.id}>
                      {asset.assetTag} — {asset.name}
                    </option>
                  ))}
                </select>
              </label>

              <label className="block md:col-span-2">
                <span className="text-sm font-medium text-slate-700">
                  Plan title *
                </span>

                <input
                  required
                  value={title}
                  onChange={(event) => setTitle(event.target.value)}
                  placeholder="Quarterly Rooftop Unit Inspection"
                  className="mt-2 w-full rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
                />
              </label>

              <label className="block md:col-span-2">
                <span className="text-sm font-medium text-slate-700">
                  Description
                </span>

                <textarea
                  value={description}
                  onChange={(event) => setDescription(event.target.value)}
                  rows={4}
                  className="mt-2 w-full resize-none rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
                />
              </label>

              <label className="block">
                <span className="text-sm font-medium text-slate-700">
                  Frequency
                </span>

                <select
                  value={frequency}
                  onChange={(event) =>
                    setFrequency(event.target.value as PMFrequency)
                  }
                  className="mt-2 w-full rounded-lg border border-slate-300 bg-white px-4 py-3"
                >
                  {frequencies.map((option) => (
                    <option key={option}>{option}</option>
                  ))}
                </select>
              </label>

              <label className="block">
                <span className="text-sm font-medium text-slate-700">
                  Next due date *
                </span>

                <input
                  required
                  type="date"
                  value={nextDueDate}
                  onChange={(event) => setNextDueDate(event.target.value)}
                  className="mt-2 w-full rounded-lg border border-slate-300 px-4 py-3"
                />
              </label>

              <label className="block">
                <span className="text-sm font-medium text-slate-700">
                  Assigned technician
                </span>

                <input
                  value={assignedTo}
                  onChange={(event) => setAssignedTo(event.target.value)}
                  className="mt-2 w-full rounded-lg border border-slate-300 px-4 py-3"
                />
              </label>

              <label className="block">
                <span className="text-sm font-medium text-slate-700">
                  Estimated minutes
                </span>

                <input
                  type="number"
                  min="1"
                  value={estimatedMinutes}
                  onChange={(event) => setEstimatedMinutes(event.target.value)}
                  className="mt-2 w-full rounded-lg border border-slate-300 px-4 py-3"
                />
              </label>
            </div>
          </section>

          <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
            <div className="flex items-center justify-between gap-4">
              <div>
                <h2 className="text-lg font-semibold text-slate-900">
                  Checklist
                </h2>
                <p className="mt-1 text-sm text-slate-500">
                  Add the steps required to complete this PM.
                </p>
              </div>

              <button
                type="button"
                onClick={addChecklistItem}
                className="inline-flex items-center gap-2 rounded-lg border border-blue-300 px-3 py-2 text-sm font-medium text-blue-700 hover:bg-blue-50"
              >
                <Plus size={17} />
                Add Step
              </button>
            </div>

            <div className="mt-5 space-y-3">
              {checklistItems.map((item, index) => (
                <div key={index} className="flex gap-3">
                  <input
                    value={item}
                    onChange={(event) =>
                      updateChecklistItem(index, event.target.value)
                    }
                    placeholder={`Checklist step ${index + 1}`}
                    className="min-w-0 flex-1 rounded-lg border border-slate-300 px-4 py-3"
                  />

                  {checklistItems.length > 1 && (
                    <button
                      type="button"
                      aria-label="Remove checklist item"
                      onClick={() => removeChecklistItem(index)}
                      className="rounded-lg border border-red-200 px-3 text-red-600 hover:bg-red-50"
                    >
                      <Trash2 size={18} />
                    </button>
                  )}
                </div>
              ))}
            </div>
          </section>

          <div className="flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
            <Link
              to="/preventive-maintenance"
              className="rounded-lg border border-slate-300 px-5 py-3 text-center font-medium text-slate-700"
            >
              Cancel
            </Link>

            <button
              type="submit"
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-blue-700 px-5 py-3 font-medium text-white hover:bg-blue-800"
            >
              <Save size={19} />
              Save PM Plan
            </button>
          </div>
        </form>
      </section>
    </main>
  );
}

export default AddPMPlan;
