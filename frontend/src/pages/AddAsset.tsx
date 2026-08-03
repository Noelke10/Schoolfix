import { useState, type FormEvent } from "react";
import { ArrowLeft, Save } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";

import { useAssets } from "../hooks/useAssets";
import type {
  Asset,
  AssetCategory,
  AssetCondition,
  AssetStatus,
} from "../types/asset";

const categories: AssetCategory[] = [
  "HVAC",
  "Electrical",
  "Plumbing",
  "Technology",
  "Kitchen",
  "Safety",
  "Vehicle",
  "Grounds",
  "Other",
];

const statuses: AssetStatus[] = [
  "Operational",
  "Needs Attention",
  "Out of Service",
  "Retired",
];

const conditions: AssetCondition[] = ["Excellent", "Good", "Fair", "Poor"];

function AddAsset() {
  const navigate = useNavigate();
  const { addAsset } = useAssets();

  const [assetTag, setAssetTag] = useState("");
  const [name, setName] = useState("");
  const [category, setCategory] = useState<AssetCategory>("HVAC");
  const [manufacturer, setManufacturer] = useState("");
  const [model, setModel] = useState("");
  const [serialNumber, setSerialNumber] = useState("");
  const [campus, setCampus] = useState("Main Campus");
  const [building, setBuilding] = useState("");
  const [room, setRoom] = useState("");
  const [installDate, setInstallDate] = useState("");
  const [status, setStatus] = useState<AssetStatus>("Operational");
  const [condition, setCondition] = useState<AssetCondition>("Good");
  const [notes, setNotes] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (
      !assetTag.trim() ||
      !name.trim() ||
      !campus.trim() ||
      !building.trim()
    ) {
      return;
    }

    const newAsset: Asset = {
      id: crypto.randomUUID(),
      assetTag: assetTag.trim(),
      name: name.trim(),
      category,
      manufacturer: manufacturer.trim() || undefined,
      model: model.trim() || undefined,
      serialNumber: serialNumber.trim() || undefined,
      campus: campus.trim(),
      building: building.trim(),
      room: room.trim() || undefined,
      installDate: installDate || undefined,
      status,
      condition,
      notes: notes.trim() || undefined,
      createdAt: new Date().toISOString(),
    };

    addAsset(newAsset);
    navigate(`/assets/${newAsset.id}`);
  }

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

        <header className="mt-5">
          <p className="text-sm font-semibold text-blue-700">
            Asset Management
          </p>

          <h1 className="mt-2 text-3xl font-bold text-slate-900">Add Asset</h1>

          <p className="mt-2 text-slate-600">
            Create an equipment record for maintenance history and
            preventive-maintenance scheduling.
          </p>
        </header>

        <form onSubmit={handleSubmit} className="mt-8 space-y-6">
          <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
            <h2 className="text-lg font-semibold text-slate-900">
              Basic information
            </h2>

            <div className="mt-5 grid gap-5 md:grid-cols-2">
              <label className="block">
                <span className="text-sm font-medium text-slate-700">
                  Asset tag *
                </span>

                <input
                  required
                  value={assetTag}
                  onChange={(event) => setAssetTag(event.target.value)}
                  placeholder="HVAC-004"
                  className="mt-2 w-full rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
                />
              </label>

              <label className="block">
                <span className="text-sm font-medium text-slate-700">
                  Asset name *
                </span>

                <input
                  required
                  value={name}
                  onChange={(event) => setName(event.target.value)}
                  placeholder="Elementary Rooftop Unit"
                  className="mt-2 w-full rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
                />
              </label>

              <label className="block">
                <span className="text-sm font-medium text-slate-700">
                  Category
                </span>

                <select
                  value={category}
                  onChange={(event) =>
                    setCategory(event.target.value as AssetCategory)
                  }
                  className="mt-2 w-full rounded-lg border border-slate-300 bg-white px-4 py-3 outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
                >
                  {categories.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
              </label>

              <label className="block">
                <span className="text-sm font-medium text-slate-700">
                  Installation date
                </span>

                <input
                  type="date"
                  value={installDate}
                  onChange={(event) => setInstallDate(event.target.value)}
                  className="mt-2 w-full rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
                />
              </label>
            </div>
          </section>

          <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
            <h2 className="text-lg font-semibold text-slate-900">
              Equipment details
            </h2>

            <div className="mt-5 grid gap-5 md:grid-cols-2">
              <label className="block">
                <span className="text-sm font-medium text-slate-700">
                  Manufacturer
                </span>

                <input
                  value={manufacturer}
                  onChange={(event) => setManufacturer(event.target.value)}
                  placeholder="Trane"
                  className="mt-2 w-full rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
                />
              </label>

              <label className="block">
                <span className="text-sm font-medium text-slate-700">
                  Model
                </span>

                <input
                  value={model}
                  onChange={(event) => setModel(event.target.value)}
                  placeholder="YSC060"
                  className="mt-2 w-full rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
                />
              </label>

              <label className="block md:col-span-2">
                <span className="text-sm font-medium text-slate-700">
                  Serial number
                </span>

                <input
                  value={serialNumber}
                  onChange={(event) => setSerialNumber(event.target.value)}
                  placeholder="Manufacturer serial number"
                  className="mt-2 w-full rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
                />
              </label>
            </div>
          </section>

          <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
            <h2 className="text-lg font-semibold text-slate-900">Location</h2>

            <div className="mt-5 grid gap-5 md:grid-cols-3">
              <label className="block">
                <span className="text-sm font-medium text-slate-700">
                  Campus *
                </span>

                <input
                  required
                  value={campus}
                  onChange={(event) => setCampus(event.target.value)}
                  className="mt-2 w-full rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
                />
              </label>

              <label className="block">
                <span className="text-sm font-medium text-slate-700">
                  Building *
                </span>

                <input
                  required
                  value={building}
                  onChange={(event) => setBuilding(event.target.value)}
                  placeholder="School"
                  className="mt-2 w-full rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
                />
              </label>

              <label className="block">
                <span className="text-sm font-medium text-slate-700">
                  Room or area
                </span>

                <input
                  value={room}
                  onChange={(event) => setRoom(event.target.value)}
                  placeholder="Mechanical Room"
                  className="mt-2 w-full rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
                />
              </label>
            </div>
          </section>

          <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
            <h2 className="text-lg font-semibold text-slate-900">
              Condition and status
            </h2>

            <div className="mt-5 grid gap-5 md:grid-cols-2">
              <label className="block">
                <span className="text-sm font-medium text-slate-700">
                  Operating status
                </span>

                <select
                  value={status}
                  onChange={(event) =>
                    setStatus(event.target.value as AssetStatus)
                  }
                  className="mt-2 w-full rounded-lg border border-slate-300 bg-white px-4 py-3 outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
                >
                  {statuses.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
              </label>

              <label className="block">
                <span className="text-sm font-medium text-slate-700">
                  Condition
                </span>

                <select
                  value={condition}
                  onChange={(event) =>
                    setCondition(event.target.value as AssetCondition)
                  }
                  className="mt-2 w-full rounded-lg border border-slate-300 bg-white px-4 py-3 outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
                >
                  {conditions.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
              </label>

              <label className="block md:col-span-2">
                <span className="text-sm font-medium text-slate-700">
                  Notes
                </span>

                <textarea
                  value={notes}
                  onChange={(event) => setNotes(event.target.value)}
                  rows={5}
                  placeholder="Service notes, warranty details, access information..."
                  className="mt-2 w-full resize-none rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
                />
              </label>
            </div>
          </section>

          <div className="flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
            <Link
              to="/assets"
              className="rounded-lg border border-slate-300 px-5 py-3 text-center font-medium text-slate-700 hover:bg-slate-50"
            >
              Cancel
            </Link>

            <button
              type="submit"
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-blue-700 px-5 py-3 font-medium text-white hover:bg-blue-800"
            >
              <Save size={19} />
              Save Asset
            </button>
          </div>
        </form>
      </section>
    </main>
  );
}

export default AddAsset;
