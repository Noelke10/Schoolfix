import { useState, type FormEvent } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";

import DescriptionStep from "../components/requestWizard/DescriptionStep";
import LocationStep from "../components/requestWizard/LocationStep";
import RequestTypeStep, {
  type RequestType,
} from "../components/requestWizard/RequestTypeStep";

import { useAssets } from "../hooks/useAssets";
import { useAuth } from "../hooks/useAuth";
import { useRequests } from "../hooks/useRequests";

function ReportIssue() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  const { addRequest } = useRequests();
  const { currentUser } = useAuth();
  const { getAssetById } = useAssets();

  const assetId = searchParams.get("assetId");
  const linkedAsset = assetId ? getAssetById(assetId) : undefined;

  const assetLocation = linkedAsset
    ? [linkedAsset.campus, linkedAsset.building, linkedAsset.room]
        .filter(Boolean)
        .join(" · ")
    : "";

  const [step, setStep] = useState(1);
  const [requestType, setRequestType] = useState<RequestType | null>(null);
  const [location, setLocation] = useState(assetLocation);
  const [description, setDescription] = useState("");

  function chooseRequestType(type: RequestType) {
    setRequestType(type);
    setStep(2);
  }

  async function submitRequest(event: FormEvent) {
    event.preventDefault();

    if (!requestType || !location.trim() || !description.trim()) {
      return;
    }

    const reporterName = currentUser
      ? `${currentUser.firstName} ${currentUser.lastName}`
      : "Unknown Reporter";

    const savedRequest = await addRequest({
      title: linkedAsset ? `${requestType}: ${linkedAsset.name}` : requestType,
      description: description.trim(),
      location: location.trim(),
      reportedBy: reporterName,
      reportedAt: new Date().toLocaleString(),
      status: "Awaiting Review",
      priority: "Medium",
      assignedTo: "Unassigned",
      assetId: linkedAsset?.id,
    });

    if (!savedRequest) {
      window.alert(
        "Your request could not be submitted. Please try again in a moment.",
      );

      return;
    }

    navigate(`/requests/${savedRequest.id}`);
  }

  return (
    <main className="min-h-screen bg-slate-100">
      {linkedAsset && (
        <section className="mx-auto mb-6 max-w-2xl rounded-xl border border-blue-200 bg-blue-50 p-4">
          <p className="text-xs font-semibold uppercase tracking-wide text-blue-700">
            Linked asset
          </p>

          <p className="mt-1 font-semibold text-slate-900">
            {linkedAsset.assetTag} — {linkedAsset.name}
          </p>

          <p className="mt-1 text-sm text-slate-600">{assetLocation}</p>
        </section>
      )}

      {step === 1 && <RequestTypeStep onSelect={chooseRequestType} />}

      {step === 2 && (
        <LocationStep
          location={location}
          onLocationChange={setLocation}
          onBack={() => setStep(1)}
          onContinue={() => setStep(3)}
        />
      )}

      {step === 3 && (
        <DescriptionStep
          description={description}
          onDescriptionChange={setDescription}
          onBack={() => setStep(2)}
          onSubmit={submitRequest}
        />
      )}
    </main>
  );
}

export default ReportIssue;
