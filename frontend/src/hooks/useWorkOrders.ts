import { useContext } from "react";

import { WorkOrderContext } from "../contexts/WorkOrderContext";

export function useWorkOrders() {
  const context = useContext(WorkOrderContext);

  if (!context) {
    throw new Error("useWorkOrders must be used inside a WorkOrderProvider");
  }

  return context;
}
