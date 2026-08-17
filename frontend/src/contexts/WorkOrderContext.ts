import { createContext } from "react";

import type {
  WorkOrder,
  WorkOrderLaborEntry,
  WorkOrderNote,
  WorkOrderPart,
  WorkOrderStatus,
} from "../types/workOrder";

export type WorkOrderContextType = {
  workOrders: WorkOrder[];

  addWorkOrder: (workOrder: WorkOrder) => void;
  updateWorkOrder: (workOrder: WorkOrder) => void;
  deleteWorkOrder: (workOrderId: string) => void;

  getWorkOrderById: (workOrderId: string) => WorkOrder | undefined;

  updateWorkOrderStatus: (workOrderId: string, status: WorkOrderStatus) => void;

  assignWorkOrder: (workOrderId: string, technician: string) => void;

  addWorkOrderNote: (workOrderId: string, note: WorkOrderNote) => void;

  addLaborEntry: (workOrderId: string, laborEntry: WorkOrderLaborEntry) => void;

  addPart: (workOrderId: string, part: WorkOrderPart) => void;
};

export const WorkOrderContext = createContext<WorkOrderContextType | undefined>(
  undefined,
);
