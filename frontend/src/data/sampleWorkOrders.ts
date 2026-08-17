import type { WorkOrder } from "../types/workOrder";

export const sampleWorkOrders: WorkOrder[] = [
  {
    id: "work-order-001",
    workOrderNumber: "WO-1001",
    title: "Inspect sanctuary rooftop unit",
    description:
      "The sanctuary is not maintaining temperature during afternoon services.",
    location: "Main Campus · Church · Sanctuary",
    assetId: "asset-001",
    priority: "High",
    status: "Open",
    requestedBy: "Parish Office",
    assignedTo: "Aaron",
    dueDate: "2026-08-06",
    notes: [],
    laborEntries: [],
    parts: [],
    createdAt: "2026-08-04T13:00:00.000Z",
    updatedAt: "2026-08-04T13:00:00.000Z",
  },
  {
    id: "work-order-002",
    workOrderNumber: "WO-1002",
    title: "Diagnose dishwasher drain error",
    description:
      "The cafeteria dishwasher intermittently displays a drain fault.",
    location: "Main Campus · School · Cafeteria Kitchen",
    assetId: "asset-003",
    priority: "Medium",
    status: "In Progress",
    requestedBy: "Cafeteria Staff",
    assignedTo: "Aaron",
    startedAt: "2026-08-04T14:30:00.000Z",
    notes: [
      {
        id: "note-001",
        author: "Aaron",
        message: "Drain line inspection started.",
        createdAt: "2026-08-04T14:35:00.000Z",
      },
    ],
    laborEntries: [],
    parts: [],
    createdAt: "2026-08-03T16:00:00.000Z",
    updatedAt: "2026-08-04T14:35:00.000Z",
  },
];
