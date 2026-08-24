import {
  AlertTriangle,
  CheckCircle2,
  FileSpreadsheet,
  Upload,
} from "lucide-react";
import { useState, type ChangeEvent } from "react";

import { useAssets } from "../hooks/useAssets";
import { useLocations } from "../hooks/useLocations";
import type { Asset, AssetCategory } from "../types/asset";

type CsvRow = Record<string, string>;

function parseCsv(text: string): CsvRow[] {
  const lines = text.split(/\r?\n/).filter((line) => line.trim().length > 0);

  if (lines.length < 2) {
    return [];
  }

  const headers = lines[0]
    .split(",")
    .map((header) => header.trim().replace(/^"|"$/g, ""));

  return lines.slice(1).map((line) => {
    const values = line
      .split(",")
      .map((value) => value.trim().replace(/^"|"$/g, ""));

    return headers.reduce<CsvRow>((row, header, index) => {
      row[header] = values[index] ?? "";
      return row;
    }, {});
  });
}

function getValue(row: CsvRow, possibleNames: string[]) {
  for (const possibleName of possibleNames) {
    const key = Object.keys(row).find(
      (rowKey) => rowKey.toLowerCase() === possibleName.toLowerCase(),
    );

    if (key && row[key]?.trim()) {
      return row[key].trim();
    }
  }

  return "";
}

function inferCategory(name: string): AssetCategory {
  const lower = name.toLowerCase();

  if (
    lower.includes("ac") ||
    lower.includes("hvac") ||
    lower.includes("heat pump") ||
    lower.includes("mini") ||
    lower.includes("furnace") ||
    lower.includes("heater") ||
    lower.includes("condenser") ||
    lower.includes("oahu") ||
    lower.includes("gfu")
  ) {
    return "HVAC";
  }

  if (
    lower.includes("water") ||
    lower.includes("fill station") ||
    lower.includes("meter")
  ) {
    return "Plumbing";
  }

  return "Other";
}

function DataImport() {
  const { addAsset, assets } = useAssets();

  const { locations } = useLocations();

  const [rows, setRows] = useState<CsvRow[]>([]);

  const [fileName, setFileName] = useState("");

  const [importedCount, setImportedCount] = useState(0);

  function handleFileChange(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];

    if (!file) {
      return;
    }

    setFileName(file.name);
    setImportedCount(0);

    const reader = new FileReader();

    reader.onload = () => {
      const text = typeof reader.result === "string" ? reader.result : "";

      setRows(parseCsv(text));
    };

    reader.readAsText(file);
  }

  function handleImport() {
    let imported = 0;

    rows.forEach((row) => {
      const name = getValue(row, ["Name", "Asset", "Asset Name"]);

      if (!name) {
        return;
      }

      const locationName = getValue(row, [
        "Location",
        "Building",
        "Facility",
        "Site",
        "Area",
      ]);

      const manufacturer = getValue(row, ["Manufacturer", "Make"]);

      const model = getValue(row, ["Model"]);

      const serialNumber = getValue(row, [
        "Serial Number",
        "Serial",
        "SerialNumber",
      ]);

      const existingAsset = assets.find(
        (asset) =>
          asset.name.trim().toLowerCase() === name.trim().toLowerCase(),
      );

      if (existingAsset) {
        return;
      }

      const matchedLocation = locations.find(
        (location) =>
          location.name.trim().toLowerCase() ===
          locationName.trim().toLowerCase(),
      );

      const assetTag =
        getValue(row, ["Asset Tag", "Asset ID", "ID", "Tag"]) ||
        `IMP-${String(assets.length + imported + 1).padStart(4, "0")}`;

      const newAsset: Asset = {
        id: crypto.randomUUID(),

        assetTag,

        name,

        category: inferCategory(name),

        manufacturer: manufacturer || undefined,

        model: model || undefined,

        serialNumber: serialNumber || undefined,

        locationId: matchedLocation?.id,

        campus: "Our Lady of the Lake",

        building: matchedLocation?.name || locationName || "Unassigned",

        status: "Operational",

        condition: "Good",

        createdAt: new Date().toISOString(),
      };

      addAsset(newAsset);

      imported += 1;
    });

    setImportedCount(imported);
  }

  return (
    <main>
      <section className="mx-auto max-w-6xl">
        <header>
          <p className="text-sm font-semibold text-blue-700">Data Management</p>

          <h1 className="mt-2 text-3xl font-bold text-slate-900">
            Import Data
          </h1>

          <p className="mt-2 max-w-2xl text-slate-600">
            Import existing asset data from spreadsheets or another maintenance
            platform.
          </p>
        </header>

        <section className="mt-8 rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="flex items-start gap-4">
            <div className="rounded-xl bg-blue-100 p-3 text-blue-700">
              <FileSpreadsheet size={25} />
            </div>

            <div>
              <h2 className="text-lg font-semibold text-slate-900">
                Asset CSV
              </h2>

              <p className="mt-1 text-sm text-slate-500">
                SchoolFix will attempt to recognize common asset and location
                column names automatically.
              </p>
            </div>
          </div>

          <label className="mt-6 flex cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed border-slate-300 p-10 text-center transition hover:border-blue-400 hover:bg-blue-50/40">
            <Upload size={34} className="text-blue-700" />

            <p className="mt-4 font-semibold text-slate-900">Choose CSV file</p>

            <p className="mt-1 text-sm text-slate-500">
              MaintainX, Excel, Google Sheets, or another CMMS
            </p>

            <input
              type="file"
              accept=".csv,text/csv"
              onChange={handleFileChange}
              className="hidden"
            />
          </label>

          {fileName && (
            <div className="mt-5 rounded-lg bg-slate-50 p-4">
              <p className="font-medium text-slate-900">{fileName}</p>

              <p className="mt-1 text-sm text-slate-500">
                {rows.length} rows detected
              </p>
            </div>
          )}
        </section>

        {rows.length > 0 && (
          <section className="mt-6 rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
              <div>
                <h2 className="text-lg font-semibold text-slate-900">
                  Import Preview
                </h2>

                <p className="mt-1 text-sm text-slate-500">
                  Showing the first 10 rows before import.
                </p>
              </div>

              <button
                type="button"
                onClick={handleImport}
                className="rounded-lg bg-blue-700 px-5 py-3 font-semibold text-white hover:bg-blue-800"
              >
                Import {rows.length} Rows
              </button>
            </div>

            <div className="mt-6 overflow-x-auto">
              <table className="min-w-full divide-y divide-slate-200 text-sm">
                <thead>
                  <tr className="text-left text-xs uppercase tracking-wide text-slate-500">
                    <th className="px-3 py-3">Asset</th>

                    <th className="px-3 py-3">Location</th>

                    <th className="px-3 py-3">Manufacturer</th>

                    <th className="px-3 py-3">Model</th>
                  </tr>
                </thead>

                <tbody className="divide-y divide-slate-100">
                  {rows.slice(0, 10).map((row, index) => {
                    const name = getValue(row, ["Name", "Asset", "Asset Name"]);

                    const location = getValue(row, [
                      "Location",
                      "Building",
                      "Facility",
                      "Site",
                      "Area",
                    ]);

                    const manufacturer = getValue(row, [
                      "Manufacturer",
                      "Make",
                    ]);

                    const model = getValue(row, ["Model"]);

                    return (
                      <tr key={index}>
                        <td className="px-3 py-4 font-medium text-slate-900">
                          {name || "Missing name"}
                        </td>

                        <td className="px-3 py-4 text-slate-600">
                          {location || "Unassigned"}
                        </td>

                        <td className="px-3 py-4 text-slate-600">
                          {manufacturer || "—"}
                        </td>

                        <td className="px-3 py-4 text-slate-600">
                          {model || "—"}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </section>
        )}

        {importedCount > 0 && (
          <section className="mt-6 rounded-xl border border-green-200 bg-green-50 p-5">
            <div className="flex items-start gap-3">
              <CheckCircle2 size={22} className="mt-0.5 text-green-700" />

              <div>
                <p className="font-semibold text-green-900">Import complete</p>

                <p className="mt-1 text-sm text-green-800">
                  {importedCount} new asset
                  {importedCount === 1 ? "" : "s"} added to SchoolFix.
                </p>
              </div>
            </div>
          </section>
        )}

        <section className="mt-6 rounded-xl border border-amber-200 bg-amber-50 p-5">
          <div className="flex items-start gap-3">
            <AlertTriangle
              size={21}
              className="mt-0.5 shrink-0 text-amber-700"
            />

            <div>
              <p className="font-semibold text-amber-900">
                Development importer
              </p>

              <p className="mt-1 text-sm leading-6 text-amber-800">
                This first version works well for simple CSVs. Before
                production, we&apos;ll add full quoted CSV parsing, column
                mapping, validation, duplicate review, and rollback.
              </p>
            </div>
          </div>
        </section>
      </section>
    </main>
  );
}

export default DataImport;
