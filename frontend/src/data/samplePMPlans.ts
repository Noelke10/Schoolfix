import type {
  PMCompletionRecord,
  PreventiveMaintenancePlan,
} from "../types/preventiveMaintenance";

export const samplePMPlans: PreventiveMaintenancePlan[] = [
  {
    id: "pm-001",
    assetId: "asset-001",
    title: "Quarterly Rooftop Unit Inspection",
    description:
      "Inspect filters, belts, electrical connections, drain pan, and operating temperatures.",
    frequency: "Quarterly",
    assignedTo: "Aaron",
    nextDueDate: "2026-08-15",
    lastCompletedDate: "2026-05-15",
    estimatedMinutes: 60,
    checklist: [
      {
        id: "check-001",
        label: "Inspect and replace filters as needed",
        completed: false,
      },
      {
        id: "check-002",
        label: "Inspect belts for wear and proper tension",
        completed: false,
      },
      {
        id: "check-003",
        label: "Inspect drain pan and condensate line",
        completed: false,
      },
      {
        id: "check-004",
        label: "Check electrical connections",
        completed: false,
      },
      {
        id: "check-005",
        label: "Record supply-air temperature",
        completed: false,
      },
    ],
    isActive: true,
    createdAt: "2026-05-15T12:00:00.000Z",
  },
  {
    id: "pm-002",
    assetId: "asset-002",
    title: "Monthly Generator Inspection",
    description: "Complete a visual inspection and verify generator readiness.",
    frequency: "Monthly",
    assignedTo: "Aaron",
    nextDueDate: "2026-08-05",
    lastCompletedDate: "2026-07-05",
    estimatedMinutes: 30,
    checklist: [
      {
        id: "check-006",
        label: "Check oil level",
        completed: false,
      },
      {
        id: "check-007",
        label: "Inspect battery and terminals",
        completed: false,
      },
      {
        id: "check-008",
        label: "Inspect fuel level",
        completed: false,
      },
      {
        id: "check-009",
        label: "Run generator test",
        completed: false,
      },
    ],
    isActive: true,
    createdAt: "2026-07-05T12:00:00.000Z",
  },
];

export const samplePMCompletionRecords: PMCompletionRecord[] = [];
