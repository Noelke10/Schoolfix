import { Link } from "react-router-dom";

import { useRequests } from "../hooks/useRequests";
import type { FacilityRequest, RequestStatus } from "../types/request";

type BoardColumn = {
  title: string;
  status: RequestStatus;
  description: string;
};

const boardColumns: BoardColumn[] = [
  {
    title: "Awaiting Review",
    status: "Awaiting Review",
    description: "New requests that need approval.",
  },
  {
    title: "Open",
    status: "Open",
    description: "Approved work that has not started.",
  },
  {
    title: "In Progress",
    status: "In Progress",
    description: "Work currently being completed.",
  },
  {
    title: "Waiting on Parts",
    status: "Waiting on Parts",
    description: "Work paused until parts or materials arrive.",
  },
  {
    title: "Completed",
    status: "Completed",
    description: "Finished work orders.",
  },
];

const eventSetups = [
  {
    id: 1,
    time: "10:00 AM",
    title: "Funeral reception setup",
    location: "Parish Hall",
  },
  {
    id: 2,
    time: "4:30 PM",
    title: "Youth ministry meeting",
    location: "Cafeteria",
  },
];

const preventiveMaintenance = [
  {
    id: 1,
    title: "Monthly generator inspection",
    due: "Due today",
  },
  {
    id: 2,
    title: "Replace HVAC filters",
    due: "Due tomorrow",
  },
];

function TechnicianDashboard() {
  const { requests, updateRequestStatus, assignRequest } = useRequests();

  const emergencyCount = requests.filter(
    (request) => request.priority === "Emergency",
  ).length;

  const openCount = requests.filter(
    (request) =>
      request.status === "Awaiting Review" || request.status === "Open",
  ).length;

  const inProgressCount = requests.filter(
    (request) => request.status === "In Progress",
  ).length;

  const completedCount = requests.filter(
    (request) => request.status === "Completed",
  ).length;

  const urgentRequests = requests.filter(
    (request) =>
      request.priority === "Emergency" || request.priority === "High",
  );

  function handleAssignToMe(requestId: number) {
    assignRequest(requestId, "Aaron");
  }

  function handleStatusChange(
    requestId: number,
    status: FacilityRequest["status"],
  ) {
    updateRequestStatus(requestId, status);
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

  return (
    <main className="min-h-screen bg-slate-100 p-6 lg:p-8">
      <section className="mx-auto max-w-[1600px]">
        <header>
          <p className="text-sm font-semibold text-blue-700">
            Technician Workspace
          </p>

          <h1 className="mt-2 text-3xl font-bold text-slate-900">
            Good morning, Aaron
          </h1>

          <p className="mt-2 text-slate-600">
            Review new requests, manage active work orders, and track
            today&apos;s facility needs.
          </p>
        </header>

        <section className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <article className="rounded-xl border border-red-200 bg-white p-5 shadow-sm">
            <p className="text-sm font-medium text-slate-500">Emergency</p>

            <p className="mt-2 text-3xl font-bold text-red-700">
              {emergencyCount}
            </p>

            <p className="mt-1 text-sm text-slate-500">
              Require immediate attention
            </p>
          </article>

          <article className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
            <p className="text-sm font-medium text-slate-500">Open Queue</p>

            <p className="mt-2 text-3xl font-bold text-slate-900">
              {openCount}
            </p>

            <p className="mt-1 text-sm text-slate-500">
              Awaiting review or start
            </p>
          </article>

          <article className="rounded-xl border border-blue-200 bg-white p-5 shadow-sm">
            <p className="text-sm font-medium text-slate-500">In Progress</p>

            <p className="mt-2 text-3xl font-bold text-blue-700">
              {inProgressCount}
            </p>

            <p className="mt-1 text-sm text-slate-500">Active work orders</p>
          </article>

          <article className="rounded-xl border border-green-200 bg-white p-5 shadow-sm">
            <p className="text-sm font-medium text-slate-500">Completed</p>

            <p className="mt-2 text-3xl font-bold text-green-700">
              {completedCount}
            </p>

            <p className="mt-1 text-sm text-slate-500">Finished work orders</p>
          </article>
        </section>

        <section className="mt-8">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="text-xl font-semibold text-slate-900">
                Needs Attention
              </h2>

              <p className="mt-1 text-sm text-slate-600">
                Emergency and high-priority requests across campus.
              </p>
            </div>

            <span className="w-fit rounded-full bg-red-100 px-3 py-1 text-sm font-semibold text-red-700">
              {urgentRequests.length} urgent
            </span>
          </div>

          {urgentRequests.length === 0 ? (
            <div className="mt-4 rounded-xl border border-slate-200 bg-white p-5 text-slate-600 shadow-sm">
              No urgent requests right now.
            </div>
          ) : (
            <div className="mt-4 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
              {urgentRequests.map((request) => (
                <article
                  key={request.id}
                  className="rounded-xl border border-red-200 bg-white p-5 shadow-sm"
                >
                  <div className="flex items-start justify-between gap-3">
                    <span
                      className={`rounded-full px-3 py-1 text-xs font-semibold ${getPriorityClasses(
                        request.priority,
                      )}`}
                    >
                      {request.priority}
                    </span>

                    <span className="text-xs font-medium text-slate-500">
                      #{request.id}
                    </span>
                  </div>

                  <h3 className="mt-4 text-lg font-semibold text-slate-900">
                    {request.title}
                  </h3>

                  <p className="mt-1 text-sm text-slate-600">
                    {request.location}
                  </p>

                  <p className="mt-3 text-sm text-slate-500">
                    Assigned to:{" "}
                    <span className="font-medium text-slate-800">
                      {request.assignedTo || "Unassigned"}
                    </span>
                  </p>

                  <div className="mt-4 flex flex-wrap gap-2">
                    {!request.assignedTo && (
                      <button
                        type="button"
                        onClick={() => handleAssignToMe(request.id)}
                        className="rounded-lg bg-blue-600 px-3 py-2 text-sm font-medium text-white hover:bg-blue-700"
                      >
                        Assign to Me
                      </button>
                    )}

                    <Link
                      to={`/requests/${request.id}`}
                      className="rounded-lg border border-slate-300 px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
                    >
                      View Request
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>

        <section className="mt-8">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="text-xl font-semibold text-slate-900">
                Work Order Board
              </h2>

              <p className="mt-1 text-sm text-slate-600">
                Move requests through each stage of the maintenance workflow.
              </p>
            </div>

            <span className="w-fit rounded-full bg-slate-200 px-3 py-1 text-sm font-semibold text-slate-700">
              {requests.length} total
            </span>
          </div>

          <div className="mt-5 grid gap-5 md:grid-cols-2 xl:grid-cols-5">
            {boardColumns.map((column) => {
              const columnRequests = requests.filter(
                (request) => request.status === column.status,
              );

              return (
                <section
                  key={column.status}
                  className="min-w-0 rounded-xl bg-slate-200/70 p-4"
                >
                  <div className="flex items-center justify-between gap-3">
                    <h3 className="font-semibold text-slate-900">
                      {column.title}
                    </h3>

                    <span className="rounded-full bg-white px-2.5 py-1 text-xs font-semibold text-slate-700">
                      {columnRequests.length}
                    </span>
                  </div>

                  <p className="mt-1 text-xs text-slate-500">
                    {column.description}
                  </p>

                  <div className="mt-4 space-y-3">
                    {columnRequests.length === 0 ? (
                      <div className="rounded-lg border border-dashed border-slate-300 bg-white/60 p-4 text-center text-sm text-slate-500">
                        No requests
                      </div>
                    ) : (
                      columnRequests.map((request) => (
                        <article
                          key={request.id}
                          className="rounded-lg border border-slate-200 bg-white p-4 shadow-sm"
                        >
                          <div className="flex items-start justify-between gap-3">
                            <span className="text-xs font-medium text-slate-500">
                              #{request.id}
                            </span>

                            <span
                              className={`rounded-full px-2 py-1 text-xs font-semibold ${getPriorityClasses(
                                request.priority,
                              )}`}
                            >
                              {request.priority}
                            </span>
                          </div>

                          <Link
                            to={`/requests/${request.id}`}
                            className="mt-3 block font-semibold text-slate-900 hover:text-blue-700"
                          >
                            {request.title}
                          </Link>

                          <p className="mt-1 text-sm text-slate-600">
                            {request.location}
                          </p>

                          <div className="mt-3 border-t border-slate-100 pt-3">
                            <p className="text-xs text-slate-500">
                              Assigned to
                            </p>

                            <p className="text-sm font-medium text-slate-800">
                              {request.assignedTo || "Unassigned"}
                            </p>
                          </div>

                          <div className="mt-4 flex flex-wrap gap-2">
                            {!request.assignedTo && (
                              <button
                                type="button"
                                onClick={() => handleAssignToMe(request.id)}
                                className="rounded-md border border-blue-300 px-2.5 py-1.5 text-xs font-medium text-blue-700 hover:bg-blue-50"
                              >
                                Assign
                              </button>
                            )}

                            {request.status !== "Open" && (
                              <button
                                type="button"
                                onClick={() =>
                                  handleStatusChange(request.id, "Open")
                                }
                                className="rounded-md border border-slate-300 px-2.5 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50"
                              >
                                Open
                              </button>
                            )}

                            {request.status !== "In Progress" && (
                              <button
                                type="button"
                                onClick={() =>
                                  handleStatusChange(request.id, "In Progress")
                                }
                                className="rounded-md bg-blue-100 px-2.5 py-1.5 text-xs font-medium text-blue-800 hover:bg-blue-200"
                              >
                                Start
                              </button>
                            )}

                            {request.status !== "Waiting on Parts" && (
                              <button
                                type="button"
                                onClick={() =>
                                  handleStatusChange(
                                    request.id,
                                    "Waiting on Parts",
                                  )
                                }
                                className="rounded-md bg-amber-100 px-2.5 py-1.5 text-xs font-medium text-amber-800 hover:bg-amber-200"
                              >
                                Waiting
                              </button>
                            )}

                            {request.status !== "Completed" && (
                              <button
                                type="button"
                                onClick={() =>
                                  handleStatusChange(request.id, "Completed")
                                }
                                className="rounded-md bg-green-100 px-2.5 py-1.5 text-xs font-medium text-green-800 hover:bg-green-200"
                              >
                                Complete
                              </button>
                            )}
                          </div>
                        </article>
                      ))
                    )}
                  </div>
                </section>
              );
            })}
          </div>
        </section>

        <section className="mt-8 grid gap-6 lg:grid-cols-2">
          <article className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
            <h2 className="text-lg font-semibold text-slate-900">
              Today&apos;s Event Setups
            </h2>

            <div className="mt-4 divide-y divide-slate-100">
              {eventSetups.map((event) => (
                <div key={event.id} className="py-4 first:pt-0">
                  <p className="text-sm font-semibold text-blue-700">
                    {event.time}
                  </p>

                  <p className="mt-1 font-medium text-slate-900">
                    {event.title}
                  </p>

                  <p className="text-sm text-slate-600">{event.location}</p>
                </div>
              ))}
            </div>
          </article>

          <article className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
            <h2 className="text-lg font-semibold text-slate-900">
              Preventive Maintenance
            </h2>

            <div className="mt-4 divide-y divide-slate-100">
              {preventiveMaintenance.map((task) => (
                <div key={task.id} className="py-4 first:pt-0">
                  <p className="font-medium text-slate-900">{task.title}</p>

                  <p className="mt-1 text-sm text-slate-600">{task.due}</p>
                </div>
              ))}
            </div>
          </article>
        </section>
      </section>
    </main>
  );
}

export default TechnicianDashboard;
