import { useState } from "react";
import { useNavigate } from "react-router-dom";

import DescriptionStep from "../components/requestWizard/DescriptionStep";
import LocationStep from "../components/requestWizard/LocationStep";
import RequestTypeStep, {
  type RequestType,
} from "../components/requestWizard/RequestTypeStep";

import { useRequests } from "../hooks/useRequests";
import type { FacilityRequest } from "../types/request";

function ReportIssue() {
  const navigate = useNavigate();
  const { addRequest } = useRequests();

  const [step, setStep] = useState(1);
  const [requestType, setRequestType] = useState<RequestType | null>(null);
  const [location, setLocation] = useState("");
  const [description, setDescription] = useState("");

  function chooseRequestType(type: RequestType) {
    setRequestType(type);
    setStep(2);
  }

  function submitRequest(event: React.FormEvent) {
    event.preventDefault();

    if (!requestType || !location.trim() || !description.trim()) {
      return;
    }

    const newRequest: FacilityRequest = {
      id: Date.now(),
      title: requestType,
      description: description.trim(),
      location: location.trim(),
      reportedBy: "Aaron",
      reportedAt: new Date().toLocaleString(),
      status: "In Progress",
      priority: "Medium",
      assignedTo: "Unassigned",
    };

    addRequest(newRequest);
    navigate("/my-requests");
  }

  return (
    <main className="min-h-screen bg-slate-100 p-8">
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
