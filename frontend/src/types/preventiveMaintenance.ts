export type PMFrequency =
  | "Weekly"
  | "Monthly"
  | "Quarterly"
  | "Semiannually"
  | "Annually";

export interface PMChecklistItem {
  id: string;
  label: string;
  completed: boolean;
}

export interface PreventiveMaintenancePlan {
  id: string;
  assetId: string;
  title: string;
  description?: string;
  frequency: PMFrequency;
  assignedTo?: string;
  nextDueDate: string;
  lastCompletedDate?: string;
  estimatedMinutes?: number;
  checklist: PMChecklistItem[];
  isActive: boolean;
  createdAt: string;
}

export interface PMCompletionRecord {
  id: string;
  planId: string;
  assetId: string;
  completedBy: string;
  completedAt: string;
  notes?: string;
  checklist: PMChecklistItem[];
}
