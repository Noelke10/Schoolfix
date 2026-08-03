import { createContext } from "react";

import type {
  PMChecklistItem,
  PMCompletionRecord,
  PreventiveMaintenancePlan,
} from "../types/preventiveMaintenance";

export type CompletePMInput = {
  planId: string;
  completedBy: string;
  notes?: string;
  checklist: PMChecklistItem[];
};

export type PMContextType = {
  plans: PreventiveMaintenancePlan[];
  completionRecords: PMCompletionRecord[];
  addPlan: (plan: PreventiveMaintenancePlan) => void;
  updatePlan: (plan: PreventiveMaintenancePlan) => void;
  deletePlan: (planId: string) => void;
  getPlanById: (planId: string) => PreventiveMaintenancePlan | undefined;
  getPlansByAssetId: (assetId: string) => PreventiveMaintenancePlan[];
  completePlan: (input: CompletePMInput) => void;
};

export const PMContext = createContext<PMContextType | undefined>(undefined);
