import { useEffect, useState, type ReactNode } from "react";

import { sampleWorkOrders } from "../data/sampleWorkOrders";
import { useRequests } from "../hooks/useRequests";
import type { RequestStatus } from "../types/request";
import type {
  WorkOrder,
  WorkOrderLaborEntry,
  WorkOrderNote,
  WorkOrderPart,
  WorkOrderStatus,
} from "../types/workOrder";
import { WorkOrderContext } from "./WorkOrderContext";

type WorkOrderProviderProps = {
  children: ReactNode;
};

const STORAGE_KEY = "schoolfix-work-orders";

function getRequestStatusFromWorkOrder(
  status: WorkOrderStatus,
): RequestStatus | null {
  switch (status) {
    case "Open":
      return "Open";

    case "In Progress":
      return "In Progress";

    case "Waiting on Parts":
      return "Waiting on Parts";

    case "Completed":
      return "Completed";

    case "Cancelled":
      return null;
  }
}

export function WorkOrderProvider({ children }: WorkOrderProviderProps) {
  const { updateRequestStatus } = useRequests();

  const [workOrders, setWorkOrders] = useState<WorkOrder[]>(() => {
    const savedWorkOrders = localStorage.getItem(STORAGE_KEY);

    if (!savedWorkOrders) {
      return sampleWorkOrders;
    }

    try {
      return JSON.parse(savedWorkOrders) as WorkOrder[];
    } catch {
      return sampleWorkOrders;
    }
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(workOrders));
  }, [workOrders]);

  function syncLinkedRequest(
    sourceRequestId: number | undefined,
    workOrderStatus: WorkOrderStatus,
  ) {
    if (!sourceRequestId) {
      return;
    }

    const requestStatus = getRequestStatusFromWorkOrder(workOrderStatus);

    if (!requestStatus) {
      return;
    }

    updateRequestStatus(sourceRequestId, requestStatus);
  }

  function addWorkOrder(workOrder: WorkOrder) {
    setWorkOrders((current) => [workOrder, ...current]);

    syncLinkedRequest(workOrder.sourceRequestId, workOrder.status);
  }

  function updateWorkOrder(updatedWorkOrder: WorkOrder) {
    setWorkOrders((current) =>
      current.map((workOrder) =>
        workOrder.id === updatedWorkOrder.id ? updatedWorkOrder : workOrder,
      ),
    );

    syncLinkedRequest(
      updatedWorkOrder.sourceRequestId,
      updatedWorkOrder.status,
    );
  }

  function deleteWorkOrder(workOrderId: string) {
    setWorkOrders((current) =>
      current.filter((workOrder) => workOrder.id !== workOrderId),
    );
  }

  function getWorkOrderById(workOrderId: string) {
    return workOrders.find((workOrder) => workOrder.id === workOrderId);
  }

  function updateWorkOrderStatus(workOrderId: string, status: WorkOrderStatus) {
    const now = new Date().toISOString();

    const existingWorkOrder = workOrders.find(
      (workOrder) => workOrder.id === workOrderId,
    );

    if (existingWorkOrder) {
      syncLinkedRequest(existingWorkOrder.sourceRequestId, status);
    }

    setWorkOrders((current) =>
      current.map((workOrder) => {
        if (workOrder.id !== workOrderId) {
          return workOrder;
        }

        return {
          ...workOrder,
          status,

          startedAt:
            status === "In Progress" && !workOrder.startedAt
              ? now
              : workOrder.startedAt,

          completedAt: status === "Completed" ? now : undefined,

          updatedAt: now,
        };
      }),
    );
  }

  function assignWorkOrder(workOrderId: string, technician: string) {
    setWorkOrders((current) =>
      current.map((workOrder) =>
        workOrder.id === workOrderId
          ? {
              ...workOrder,
              assignedTo: technician,
              updatedAt: new Date().toISOString(),
            }
          : workOrder,
      ),
    );
  }

  function addWorkOrderNote(workOrderId: string, note: WorkOrderNote) {
    setWorkOrders((current) =>
      current.map((workOrder) =>
        workOrder.id === workOrderId
          ? {
              ...workOrder,
              notes: [note, ...workOrder.notes],
              updatedAt: new Date().toISOString(),
            }
          : workOrder,
      ),
    );
  }

  function addLaborEntry(workOrderId: string, laborEntry: WorkOrderLaborEntry) {
    setWorkOrders((current) =>
      current.map((workOrder) =>
        workOrder.id === workOrderId
          ? {
              ...workOrder,
              laborEntries: [laborEntry, ...workOrder.laborEntries],
              updatedAt: new Date().toISOString(),
            }
          : workOrder,
      ),
    );
  }

  function addPart(workOrderId: string, part: WorkOrderPart) {
    setWorkOrders((current) =>
      current.map((workOrder) =>
        workOrder.id === workOrderId
          ? {
              ...workOrder,
              parts: [part, ...workOrder.parts],
              updatedAt: new Date().toISOString(),
            }
          : workOrder,
      ),
    );
  }

  return (
    <WorkOrderContext.Provider
      value={{
        workOrders,
        addWorkOrder,
        updateWorkOrder,
        deleteWorkOrder,
        getWorkOrderById,
        updateWorkOrderStatus,
        assignWorkOrder,
        addWorkOrderNote,
        addLaborEntry,
        addPart,
      }}
    >
      {children}
    </WorkOrderContext.Provider>
  );
}
