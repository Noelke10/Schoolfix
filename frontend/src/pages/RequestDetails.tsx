import {
  ArrowLeft,
  CheckCircle2,
  ExternalLink,
  MapPin,
  PackageCheck,
  User,
  UserCheck,
  XCircle,
} from "lucide-react";
import { Link, useNavigate, useParams } from "react-router-dom";

import { useAssets } from "../hooks/useAssets";
import { useAuth } from "../hooks/useAuth";
import { useRequests } from "../hooks/useRequests";
import { useWorkOrders } from "../hooks/useWorkOrders";
import type { WorkOrder } from "../types/workOrder";

function RequestDetails() {
  const navigate = useNavigate();
  const { requestId } = useParams();

  const { currentUser } = useAuth();

  const { requests, updateRequestStatus, assignRequest } = useRequests();

  const { workOrders, addWorkOrder } = useWorkOrders();
  const { getAssetById } = useAssets();

  const request = requests.find((item) => item.id === requestId);

  if (!request) {
    return (
      <main className="mx-auto max-w-5xl">
        <Link
          to="/my-requests"
          className="inline-flex items-center gap-2 text-sm font-medium text-blue-700"
        >
          <ArrowLeft size={18} />
          Back to requests
        </Link>

        <div className="mt-6 rounded-xl border border-slate-200 bg-white p-8 shadow-sm">
          <h1 className="text-2xl font-bold text-slate-900">
            Request Not Found
          </h1>
        </div>
      </main>
    );
  }

  const requestIdToUse = request.id;
  const requestTitle = request.title;
  const requestDescription = request.description;
  const requestLocation = request.location;
  const requestAssetId = request.assetId;
  const requestPriority = request.priority;
  const requestReportedBy = request.reportedBy;
  const requestAssignedTo = request.assignedTo;

  const linkedAsset = requestAssetId ? getAssetById(requestAssetId) : undefined;

  const linkedWorkOrder = workOrders.find(
    (workOrder) => workOrder.sourceRequestId === requestIdToUse,
  );

  const canReview =
    currentUser?.role === "Facilities Director" ||
    currentUser?.role === "Administrator";

  const canAssign =
    currentUser?.role === "Technician" ||
    currentUser?.role === "Facilities Director" ||
    currentUser?.role === "Administrator";

  function generateWorkOrderNumber() {
    const existingNumbers = workOrders
      .map((workOrder) => Number(workOrder.workOrderNumber.replace("WO-", "")))
      .filter((number) => !Number.isNaN(number));

    const highestNumber =
      existingNumbers.length > 0 ? Math.max(...existingNumbers) : 1000;

    return `WO-${highestNumber + 1}`;
  }

  async function handleAssignToMe() {
    if (!currentUser) {
      return;
    }

    await assignRequest(
      requestIdToUse,
      `${currentUser.firstName} ${currentUser.lastName}`,
    );
  }

  async function approveRequest() {
    if (linkedWorkOrder) {
      navigate(`/work-orders/${linkedWorkOrder.id}`);
      return;
    }

    const now = new Date().toISOString();

    const newWorkOrder: WorkOrder = {
      id: crypto.randomUUID(),
      workOrderNumber: generateWorkOrderNumber(),
      title: requestTitle,
      description: requestDescription,
      location: requestLocation,
      sourceRequestId: requestIdToUse,
      assetId: requestAssetId,
      priority: requestPriority,
      status: "Open",
      requestedBy: requestReportedBy,
      assignedTo:
        requestAssignedTo && requestAssignedTo !== "Unassigned"
          ? requestAssignedTo
          : undefined,
      notes: [],
      laborEntries: [],
      parts: [],
      createdAt: now,
      updatedAt: now,
    };
    try {
      await addWorkOrder(newWorkOrder);

      navigate(`/work-orders/${newWorkOrder.id}`);
    } catch (error) {
      console.error("Failed to create work order:", error);

      window.alert("The work order could not be created. Please try again.");
    }
  }

  async function rejectRequest() {
    const confirmed = window.confirm(
      "Reject this request? It will not create a work order.",
    );

    if (!confirmed) {
      return;
    }

    await updateRequestStatus(requestIdToUse, "Rejected");
  }

  return (
    <main className="mx-auto max-w-6xl">
      <Link
        to="/my-requests"
        className="inline-flex items-center gap-2 text-sm font-medium text-blue-700 hover:text-blue-800"
      >
        <ArrowLeft size={18} />
        Back to requests
      </Link>

      <header className="mt-5 flex flex-col gap-5 lg:flex-row lg:items-start lg:justify-between">
        <div>
          <p className="text-sm font-semibold text-blue-700">
            Request #{request.id.slice(0, 8)}
          </p>

          <h1 className="mt-2 text-3xl font-bold text-slate-900">
            {request.title}
          </h1>

          <p className="mt-2 text-slate-600">
            Submitted by {request.reportedBy}
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          <span className="rounded-full bg-slate-100 px-4 py-2 text-sm font-semibold text-slate-700">
            {request.status}
          </span>

          <span className="rounded-full bg-amber-100 px-4 py-2 text-sm font-semibold text-amber-700">
            {request.priority}
          </span>
        </div>
      </header>

      {canAssign &&
        request.status !== "Completed" &&
        request.status !== "Rejected" && (
          <section className="mt-6 flex flex-col gap-4 rounded-xl border border-slate-200 bg-white p-5 shadow-sm sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="font-semibold text-slate-900">Assignment</h2>

              <p className="mt-1 text-sm text-slate-600">
                {request.assignedTo
                  ? `Assigned to ${request.assignedTo}`
                  : "This request is currently unassigned."}
              </p>
            </div>

            {currentUser &&
              request.assignedTo !==
                `${currentUser.firstName} ${currentUser.lastName}` && (
                <button
                  type="button"
                  onClick={handleAssignToMe}
                  className="inline-flex items-center justify-center gap-2 rounded-lg bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white hover:bg-slate-800"
                >
                  <UserCheck size={18} />
                  Assign to Me
                </button>
              )}
          </section>
        )}

      {linkedWorkOrder && (
        <section className="mt-6 flex flex-col gap-4 rounded-xl border border-green-200 bg-green-50 p-5 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-start gap-3">
            <PackageCheck
              size={22}
              className="mt-0.5 shrink-0 text-green-700"
            />

            <div>
              <p className="font-semibold text-green-900">Work order created</p>

              <p className="mt-1 text-sm text-green-800">
                {linkedWorkOrder.workOrderNumber} is tracking this request.
              </p>
            </div>
          </div>

          <Link
            to={`/work-orders/${linkedWorkOrder.id}`}
            className="inline-flex items-center gap-2 rounded-lg bg-green-700 px-4 py-2.5 text-sm font-semibold text-white hover:bg-green-800"
          >
            Open Work Order
            <ExternalLink size={16} />
          </Link>
        </section>
      )}

      {request.status === "Awaiting Review" &&
        canReview &&
        !linkedWorkOrder && (
          <section className="mt-6 rounded-xl border border-blue-200 bg-blue-50 p-5">
            <h2 className="font-semibold text-slate-900">Facilities Review</h2>

            <p className="mt-1 text-sm text-slate-600">
              Approving this request creates a work order and places it into the
              maintenance queue.
            </p>

            <div className="mt-4 flex flex-col gap-3 sm:flex-row">
              <button
                type="button"
                onClick={approveRequest}
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-blue-700 px-5 py-3 font-semibold text-white hover:bg-blue-800"
              >
                <CheckCircle2 size={19} />
                Approve & Create Work Order
              </button>

              <button
                type="button"
                onClick={rejectRequest}
                className="inline-flex items-center justify-center gap-2 rounded-lg border border-red-200 bg-white px-5 py-3 font-semibold text-red-700 hover:bg-red-50"
              >
                <XCircle size={19} />
                Reject Request
              </button>
            </div>
          </section>
        )}

      {request.status === "Rejected" && (
        <section className="mt-6 rounded-xl border border-red-200 bg-red-50 p-5">
          <p className="font-semibold text-red-900">
            This request was rejected.
          </p>

          <p className="mt-1 text-sm text-red-700">
            No work order was created.
          </p>
        </section>
      )}

      <section className="mt-6 grid gap-6 lg:grid-cols-3">
        <article className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm lg:col-span-2">
          <h2 className="text-lg font-semibold text-slate-900">
            Request Details
          </h2>

          <div className="mt-6 grid gap-6 sm:grid-cols-2">
            <div>
              <p className="text-sm text-slate-500">Location</p>

              <div className="mt-2 flex items-start gap-2">
                <MapPin size={18} className="mt-0.5 shrink-0 text-slate-400" />

                <p className="font-medium text-slate-900">{request.location}</p>
              </div>
            </div>

            <div>
              <p className="text-sm text-slate-500">Reported By</p>

              <div className="mt-2 flex items-center gap-2">
                <User size={18} className="text-slate-400" />

                <p className="font-medium text-slate-900">
                  {request.reportedBy}
                </p>
              </div>
            </div>

            <div>
              <p className="text-sm text-slate-500">Reported At</p>

              <p className="mt-2 font-medium text-slate-900">
                {new Date(request.reportedAt).toLocaleString()}
              </p>
            </div>

            <div>
              <p className="text-sm text-slate-500">Assigned To</p>

              <p className="mt-2 font-medium text-slate-900">
                {request.assignedTo || "Unassigned"}
              </p>
            </div>
          </div>
        </article>

        <article className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="text-lg font-semibold text-slate-900">Linked Asset</h2>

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
                className="mt-4 inline-flex text-sm font-semibold text-blue-700"
              >
                View Asset →
              </Link>
            </div>
          ) : (
            <p className="mt-4 text-sm text-slate-500">
              No asset was linked to this request.
            </p>
          )}
        </article>
      </section>

      <article className="mt-6 rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
        <h2 className="text-lg font-semibold text-slate-900">Description</h2>

        <p className="mt-4 whitespace-pre-wrap leading-7 text-slate-700">
          {request.description}
        </p>
      </article>
    </main>
  );
}

export default RequestDetails;
