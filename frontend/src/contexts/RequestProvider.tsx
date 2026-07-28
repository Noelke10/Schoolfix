import { useEffect, useState, type ReactNode } from "react";

import { sampleRequests } from "../data/requests";
import type { FacilityRequest } from "../types/request";
import { RequestContext } from "./RequestContext";

type RequestProviderProps = {
  children: ReactNode;
};

const STORAGE_KEY = "schoolfix-requests";

export function RequestProvider({ children }: RequestProviderProps) {
  const [requests, setRequests] = useState<FacilityRequest[]>(() => {
    const savedRequests = localStorage.getItem(STORAGE_KEY);

    if (!savedRequests) {
      return sampleRequests;
    }

    try {
      return JSON.parse(savedRequests) as FacilityRequest[];
    } catch {
      return sampleRequests;
    }
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(requests));
  }, [requests]);

  function addRequest(request: FacilityRequest) {
    setRequests((currentRequests) => [request, ...currentRequests]);
  }

  function updateRequestStatus(
    requestId: number,
    status: FacilityRequest["status"],
  ) {
    setRequests((currentRequests) =>
      currentRequests.map((request) =>
        request.id === requestId ? { ...request, status } : request,
      ),
    );
  }

  function assignRequest(requestId: number, technician: string) {
    setRequests((currentRequests) =>
      currentRequests.map((request) =>
        request.id === requestId
          ? { ...request, assignedTo: technician }
          : request,
      ),
    );
  }

  return (
    <RequestContext.Provider
      value={{
        requests,
        addRequest,
        updateRequestStatus,
        assignRequest,
      }}
    >
      {children}
    </RequestContext.Provider>
  );
}
