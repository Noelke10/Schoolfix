import { createContext } from "react";

import type { FacilityRequest } from "../types/request";

export type RequestContextType = {
  requests: FacilityRequest[];

  addRequest: (
    request: Omit<FacilityRequest, "id"> & { id?: string },
  ) => Promise<FacilityRequest | null>;

  updateRequestStatus: (
    requestId: string,
    status: FacilityRequest["status"],
  ) => Promise<void>;

  assignRequest: (requestId: string, technician: string) => Promise<void>;
};

export const RequestContext = createContext<RequestContextType | undefined>(
  undefined,
);
