import { useEffect, useState, type ReactNode } from "react";

import {
  samplePMCompletionRecords,
  samplePMPlans,
} from "../data/samplePMPlans";
import type {
  PMCompletionRecord,
  PreventiveMaintenancePlan,
} from "../types/preventiveMaintenance";
import { calculateNextDueDate } from "../utils/pmDates";
import { PMContext, type CompletePMInput } from "./PMContext";

type PMProviderProps = {
  children: ReactNode;
};

const PLANS_STORAGE_KEY = "schoolfix-pm-plans";
const RECORDS_STORAGE_KEY = "schoolfix-pm-records";

export function PMProvider({ children }: PMProviderProps) {
  const [plans, setPlans] = useState<PreventiveMaintenancePlan[]>(() => {
    const savedPlans = localStorage.getItem(PLANS_STORAGE_KEY);

    if (!savedPlans) {
      return samplePMPlans;
    }

    try {
      return JSON.parse(savedPlans) as PreventiveMaintenancePlan[];
    } catch {
      return samplePMPlans;
    }
  });

  const [completionRecords, setCompletionRecords] = useState<
    PMCompletionRecord[]
  >(() => {
    const savedRecords = localStorage.getItem(RECORDS_STORAGE_KEY);

    if (!savedRecords) {
      return samplePMCompletionRecords;
    }

    try {
      return JSON.parse(savedRecords) as PMCompletionRecord[];
    } catch {
      return samplePMCompletionRecords;
    }
  });

  useEffect(() => {
    localStorage.setItem(PLANS_STORAGE_KEY, JSON.stringify(plans));
  }, [plans]);

  useEffect(() => {
    localStorage.setItem(
      RECORDS_STORAGE_KEY,
      JSON.stringify(completionRecords),
    );
  }, [completionRecords]);

  function addPlan(plan: PreventiveMaintenancePlan) {
    setPlans((currentPlans) => [plan, ...currentPlans]);
  }

  function updatePlan(updatedPlan: PreventiveMaintenancePlan) {
    setPlans((currentPlans) =>
      currentPlans.map((plan) =>
        plan.id === updatedPlan.id ? updatedPlan : plan,
      ),
    );
  }

  function deletePlan(planId: string) {
    setPlans((currentPlans) =>
      currentPlans.filter((plan) => plan.id !== planId),
    );
  }

  function getPlanById(planId: string) {
    return plans.find((plan) => plan.id === planId);
  }

  function getPlansByAssetId(assetId: string) {
    return plans.filter((plan) => plan.assetId === assetId);
  }

  function completePlan(input: CompletePMInput) {
    const plan = plans.find((currentPlan) => currentPlan.id === input.planId);

    if (!plan) {
      return;
    }

    const completedAt = new Date().toISOString();
    const completedDate = completedAt.split("T")[0];

    const record: PMCompletionRecord = {
      id: crypto.randomUUID(),
      planId: plan.id,
      assetId: plan.assetId,
      completedBy: input.completedBy,
      completedAt,
      notes: input.notes?.trim() || undefined,
      checklist: input.checklist,
    };

    const nextDueDate = calculateNextDueDate(completedDate, plan.frequency);

    setCompletionRecords((currentRecords) => [record, ...currentRecords]);

    setPlans((currentPlans) =>
      currentPlans.map((currentPlan) =>
        currentPlan.id === plan.id
          ? {
              ...currentPlan,
              lastCompletedDate: completedDate,
              nextDueDate,
              checklist: currentPlan.checklist.map((item) => ({
                ...item,
                completed: false,
              })),
            }
          : currentPlan,
      ),
    );
  }

  return (
    <PMContext.Provider
      value={{
        plans,
        completionRecords,
        addPlan,
        updatePlan,
        deletePlan,
        getPlanById,
        getPlansByAssetId,
        completePlan,
      }}
    >
      {children}
    </PMContext.Provider>
  );
}
