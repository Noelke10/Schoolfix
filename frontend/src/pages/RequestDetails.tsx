import { Link, useParams } from "react-router-dom";
import { sampleRequests } from "../data/requests";

export default function RequestDetails() {
  const { requestId } = useParams();

  const request = sampleRequests.find(
    (request) => request.id === Number(requestId),
  );

  if (!request) {
    return (
      <div className="space-y-4">
        <Link to="/my-requests" className="text-blue-600 hover:underline">
          ← Back to My Requests
        </Link>

        <h1 className="text-2xl font-bold text-slate-900">Request Not Found</h1>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <Link to="/my-requests" className="text-blue-600 hover:underline">
        ← Back to My Requests
      </Link>

      <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm font-medium text-blue-700">
              Request #{request.id}
            </p>

            <h1 className="mt-1 text-3xl font-bold text-slate-900">
              {request.title}
            </h1>
          </div>

          <span className="rounded-full bg-slate-100 px-4 py-2 text-sm font-medium text-slate-700">
            {request.status}
          </span>
        </div>

        <div className="mt-8 grid gap-6 md:grid-cols-2">
          <div>
            <h2 className="text-sm font-semibold uppercase tracking-wide text-slate-500">
              Location
            </h2>
            <p className="mt-2 text-slate-900">{request.location}</p>
          </div>

          <div>
            <h2 className="text-sm font-semibold uppercase tracking-wide text-slate-500">
              Priority
            </h2>
            <p className="mt-2 text-slate-900">{request.priority}</p>
          </div>

          <div>
            <h2 className="text-sm font-semibold uppercase tracking-wide text-slate-500">
              Reported By
            </h2>
            <p className="mt-2 text-slate-900">{request.reportedBy}</p>
          </div>

          <div>
            <h2 className="text-sm font-semibold uppercase tracking-wide text-slate-500">
              Current Status
            </h2>
            <p className="mt-2 text-slate-900">{request.status}</p>
          </div>
        </div>
      </div>

      <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
        <h2 className="text-xl font-semibold text-slate-900">Description</h2>

        <p className="mt-4 text-slate-700">
          This is where the full request description will appear once we connect
          the application to the backend.
        </p>
      </div>

      <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
        <h2 className="text-xl font-semibold text-slate-900">Activity</h2>

        <ul className="mt-4 space-y-3 text-slate-700">
          <li>• Request submitted</li>
          <li>• Waiting for technician assignment</li>
        </ul>
      </div>
    </div>
  );
}
