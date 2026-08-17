import { Calendar, MapPin, User } from "lucide-react";
import { Link } from "react-router-dom";

import type { FacilityRequest } from "../../types/request";

type RequestCardProps = {
  request: FacilityRequest;
};

function getStatusClasses(status: FacilityRequest["status"]) {
  switch (status) {
    case "Awaiting Review":
      return "bg-amber-100 text-amber-700";
    case "Open":
      return "bg-slate-100 text-slate-700";
    case "In Progress":
      return "bg-blue-100 text-blue-700";
    case "Waiting on Parts":
      return "bg-purple-100 text-purple-700";
    case "Completed":
      return "bg-green-100 text-green-700";
    case "Rejected":
      return "bg-red-100 text-red-700";
  }
}

function getPriorityClasses(priority: FacilityRequest["priority"]) {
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

function RequestCard({ request }: RequestCardProps) {
  return (
    <Link
      to={`/requests/${request.id}`}
      className="block rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
    >
      <article className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm transition hover:border-blue-300 hover:shadow-md">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
          <div className="min-w-0">
            <p className="text-xs font-semibold uppercase tracking-wide text-blue-700">
              Request #{request.id}
            </p>

            <h2 className="mt-1 text-lg font-semibold text-slate-900">
              {request.title}
            </h2>

            <p className="mt-2 line-clamp-2 text-sm leading-6 text-slate-600">
              {request.description}
            </p>
          </div>

          <div className="flex shrink-0 flex-wrap gap-2">
            <span
              className={`rounded-full px-3 py-1 text-xs font-semibold ${getStatusClasses(
                request.status,
              )}`}
            >
              {request.status}
            </span>

            <span
              className={`rounded-full px-3 py-1 text-xs font-semibold ${getPriorityClasses(
                request.priority,
              )}`}
            >
              {request.priority}
            </span>
          </div>
        </div>

        <div className="mt-5 grid gap-3 border-t border-slate-100 pt-4 text-sm text-slate-600 sm:grid-cols-3">
          <div className="flex items-center gap-2">
            <MapPin size={17} className="shrink-0 text-slate-400" />
            <span className="truncate">{request.location}</span>
          </div>

          <div className="flex items-center gap-2">
            <User size={17} className="shrink-0 text-slate-400" />
            <span className="truncate">{request.reportedBy}</span>
          </div>

          <div className="flex items-center gap-2">
            <Calendar size={17} className="shrink-0 text-slate-400" />
            <span className="truncate">{request.reportedAt}</span>
          </div>
        </div>

        <div className="mt-4 flex items-center justify-between">
          <p className="text-sm text-slate-500">
            Assigned to:{" "}
            <span className="font-medium text-slate-800">
              {request.assignedTo || "Unassigned"}
            </span>
          </p>

          <span className="text-sm font-semibold text-blue-700">
            View details →
          </span>
        </div>
      </article>
    </Link>
  );
}

export default RequestCard;
