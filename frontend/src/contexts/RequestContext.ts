import { createContext } from "react";
import type { FacilityRequest } from "../types/request";

export type RequestContextType = {
  requests: FacilityRequest[];
  addRequest: (request: FacilityRequest) => void;
  updateRequestStatus: (
    requestId: number,
    status: FacilityRequest["status"],
  ) => void;
  assignRequest: (requestId: number, technician: string) => void;
};

export const RequestContext = createContext<RequestContextType | undefined>(
  undefined,
);
