export type WorkOrderStatus =
  | "Open"
  | "In Progress"
  | "Waiting on Parts"
  | "Completed"
  | "Cancelled";

export type WorkOrderPriority = "Low" | "Medium" | "High" | "Emergency";

export interface WorkOrderNote {
  id: string;
  author: string;
  message: string;
  createdAt: string;
}

export interface WorkOrderLaborEntry {
  id: string;
  technician: string;
  hours: number;
  date: string;
  notes?: string;
}

export interface WorkOrderPart {
  id: string;
  name: string;
  quantity: number;
  unitCost?: number;
}

export interface WorkOrder {
  id: string;
  workOrderNumber: string;
  title: string;
  description: string;
  location: string;

  sourceRequestId?: number;
  assetId?: string;

  priority: WorkOrderPriority;
  status: WorkOrderStatus;

  requestedBy: string;
  assignedTo?: string;

  dueDate?: string;
  startedAt?: string;
  completedAt?: string;

  notes: WorkOrderNote[];
  laborEntries: WorkOrderLaborEntry[];
  parts: WorkOrderPart[];

  createdAt: string;
  updatedAt: string;
}
