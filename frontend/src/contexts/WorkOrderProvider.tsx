import { useEffect, useState, type ReactNode } from "react";

import { supabase } from "../lib/supabase";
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

type DatabaseWorkOrder = {
  id: string;
  work_order_number: string;
  title: string;
  description: string;
  location: string;
  source_request_id: string | null;
  asset_id: string | null;
  priority: WorkOrder["priority"];
  status: WorkOrderStatus;
  requested_by: string;
  assigned_to: string | null;
  due_date: string | null;
  started_at: string | null;
  completed_at: string | null;
  notes: WorkOrderNote[];
  labor_entries: WorkOrderLaborEntry[];
  parts: WorkOrderPart[];
  created_at: string;
  updated_at: string;
};

function mapWorkOrder(row: DatabaseWorkOrder): WorkOrder {
  return {
    id: row.id,
    workOrderNumber: row.work_order_number,
    title: row.title,
    description: row.description,
    location: row.location,
    sourceRequestId: row.source_request_id ?? undefined,
    assetId: row.asset_id ?? undefined,
    priority: row.priority,
    status: row.status,
    requestedBy: row.requested_by,
    assignedTo: row.assigned_to ?? undefined,
    dueDate: row.due_date ?? undefined,
    startedAt: row.started_at ?? undefined,
    completedAt: row.completed_at ?? undefined,
    notes: row.notes ?? [],
    laborEntries: row.labor_entries ?? [],
    parts: row.parts ?? [],
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  };
}

function toDatabaseWorkOrder(workOrder: WorkOrder) {
  return {
    id: workOrder.id,
    work_order_number: workOrder.workOrderNumber,
    title: workOrder.title,
    description: workOrder.description,
    location: workOrder.location,
    source_request_id: workOrder.sourceRequestId ?? null,
    asset_id: workOrder.assetId ?? null,
    priority: workOrder.priority,
    status: workOrder.status,
    requested_by: workOrder.requestedBy,
    assigned_to: workOrder.assignedTo ?? null,
    due_date: workOrder.dueDate ?? null,
    started_at: workOrder.startedAt ?? null,
    completed_at: workOrder.completedAt ?? null,
    notes: workOrder.notes,
    labor_entries: workOrder.laborEntries,
    parts: workOrder.parts,
    created_at: workOrder.createdAt,
    updated_at: workOrder.updatedAt,
  };
}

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

  const [workOrders, setWorkOrders] = useState<WorkOrder[]>([]);

  useEffect(() => {
    let active = true;

    async function loadWorkOrders() {
      const { data, error } = await supabase
        .from("work_orders")
        .select("*")
        .order("created_at", { ascending: false });

      if (error) {
        console.error("Error loading work orders:", error);
        return;
      }

      if (active) {
        setWorkOrders((data as DatabaseWorkOrder[]).map(mapWorkOrder));
      }
    }

    void loadWorkOrders();

    return () => {
      active = false;
    };
  }, []);

  async function syncLinkedRequest(
    sourceRequestId: string | undefined,
    status: WorkOrderStatus,
  ) {
    if (!sourceRequestId) return;

    const requestStatus = getRequestStatusFromWorkOrder(status);

    if (!requestStatus) return;

    await updateRequestStatus(sourceRequestId, requestStatus);
  }

  async function saveWorkOrder(workOrder: WorkOrder) {
    const { data, error } = await supabase
      .from("work_orders")
      .update(toDatabaseWorkOrder(workOrder))
      .eq("id", workOrder.id)
      .select()
      .single();

    if (error) {
      console.error("Error updating work order:", error);
      throw error;
    }

    const saved = mapWorkOrder(data as DatabaseWorkOrder);

    setWorkOrders((current) =>
      current.map((item) => (item.id === saved.id ? saved : item)),
    );

    await syncLinkedRequest(saved.sourceRequestId, saved.status);

    return saved;
  }

  async function addWorkOrder(workOrder: WorkOrder) {
    const { data, error } = await supabase
      .from("work_orders")
      .insert(toDatabaseWorkOrder(workOrder))
      .select()
      .single();

    if (error) {
      console.error("Error creating work order:", error);
      throw error;
    }

    const saved = mapWorkOrder(data as DatabaseWorkOrder);

    setWorkOrders((current) => [
      saved,
      ...current.filter((item) => item.id !== saved.id),
    ]);

    await syncLinkedRequest(saved.sourceRequestId, saved.status);

    return saved;
  }

  async function updateWorkOrder(updatedWorkOrder: WorkOrder) {
    await saveWorkOrder({
      ...updatedWorkOrder,
      updatedAt: new Date().toISOString(),
    });
  }

  async function deleteWorkOrder(workOrderId: string) {
    const { error } = await supabase
      .from("work_orders")
      .delete()
      .eq("id", workOrderId);

    if (error) {
      console.error("Error deleting work order:", error);
      throw error;
    }

    setWorkOrders((current) =>
      current.filter((item) => item.id !== workOrderId),
    );
  }

  function getWorkOrderById(workOrderId: string) {
    return workOrders.find((item) => item.id === workOrderId);
  }

  async function modifyWorkOrder(
    workOrderId: string,
    modify: (workOrder: WorkOrder) => WorkOrder,
  ) {
    const { data, error } = await supabase
      .from("work_orders")
      .select("*")
      .eq("id", workOrderId)
      .single();

    if (error) {
      console.error("Error finding work order:", error);
      throw error;
    }

    const existing = mapWorkOrder(data as DatabaseWorkOrder);

    const updated = modify(existing);

    await saveWorkOrder({
      ...updated,
      updatedAt: new Date().toISOString(),
    });
  }

  async function updateWorkOrderStatus(
    workOrderId: string,
    status: WorkOrderStatus,
  ) {
    await modifyWorkOrder(workOrderId, (workOrder) => {
      const now = new Date().toISOString();

      return {
        ...workOrder,
        status,
        startedAt:
          status === "In Progress" && !workOrder.startedAt
            ? now
            : workOrder.startedAt,
        completedAt: status === "Completed" ? now : undefined,
      };
    });
  }

  async function assignWorkOrder(workOrderId: string, technician: string) {
    await modifyWorkOrder(workOrderId, (workOrder) => ({
      ...workOrder,
      assignedTo: technician,
    }));
  }

  async function addWorkOrderNote(workOrderId: string, note: WorkOrderNote) {
    await modifyWorkOrder(workOrderId, (workOrder) => ({
      ...workOrder,
      notes: [note, ...workOrder.notes],
    }));
  }

  async function addLaborEntry(
    workOrderId: string,
    laborEntry: WorkOrderLaborEntry,
  ) {
    await modifyWorkOrder(workOrderId, (workOrder) => ({
      ...workOrder,
      laborEntries: [laborEntry, ...workOrder.laborEntries],
    }));
  }

  async function addPart(workOrderId: string, part: WorkOrderPart) {
    await modifyWorkOrder(workOrderId, (workOrder) => ({
      ...workOrder,
      parts: [part, ...workOrder.parts],
    }));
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
