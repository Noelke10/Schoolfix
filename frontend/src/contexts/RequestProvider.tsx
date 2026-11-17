import { useEffect, useState, type ReactNode } from "react";

import { supabase } from "../lib/supabase";
import type { FacilityRequest } from "../types/request";
import { RequestContext } from "./RequestContext";

type RequestProviderProps = {
  children: ReactNode;
};

type DatabaseRequest = {
  id: string;
  title: string;
  description: string;
  location: string;
  reported_by: string;
  reported_at: string;
  status: FacilityRequest["status"];
  priority: FacilityRequest["priority"];
  assigned_to: string | null;
  asset_id: string | null;
};

function mapDatabaseRequest(request: DatabaseRequest): FacilityRequest {
  return {
    id: request.id,
    title: request.title,
    description: request.description,
    location: request.location,
    reportedBy: request.reported_by,
    reportedAt: request.reported_at,
    status: request.status,
    priority: request.priority,
    assignedTo: request.assigned_to ?? undefined,
    assetId: request.asset_id ?? undefined,
  };
}

export function RequestProvider({ children }: RequestProviderProps) {
  const [requests, setRequests] = useState<FacilityRequest[]>([]);

  useEffect(() => {
    async function loadRequests() {
      const { data, error } = await supabase
        .from("requests")
        .select("*")
        .order("created_at", {
          ascending: false,
        });

      if (error) {
        console.error("Error loading requests:", error);

        return;
      }

      const loadedRequests = (data as DatabaseRequest[]).map(
        mapDatabaseRequest,
      );

      setRequests(loadedRequests);
    }

    void loadRequests();
  }, []);

  async function addRequest(
    request: Omit<FacilityRequest, "id"> & { id?: string },
  ): Promise<FacilityRequest | null> {
    const { data, error } = await supabase
      .from("requests")
      .insert({
        title: request.title,
        description: request.description,
        location: request.location,
        reported_by: request.reportedBy,
        reported_at: request.reportedAt,
        status: request.status,
        priority: request.priority,
        assigned_to: request.assignedTo ?? null,
        asset_id: request.assetId ?? null,
      })
      .select()
      .single();

    if (error) {
      console.error("Error creating request:", error);

      return null;
    }

    const newRequest = mapDatabaseRequest(data as DatabaseRequest);

    setRequests((currentRequests) => [newRequest, ...currentRequests]);

    return newRequest;
  }

  async function updateRequestStatus(
    requestId: string,
    status: FacilityRequest["status"],
  ) {
    const { data, error } = await supabase
      .from("requests")
      .update({
        status,
      })
      .eq("id", requestId)
      .select()
      .single();

    if (error) {
      console.error("Error updating request:", error);

      return;
    }

    const updatedRequest = mapDatabaseRequest(data as DatabaseRequest);

    setRequests((currentRequests) =>
      currentRequests.map((request) =>
        request.id === requestId ? updatedRequest : request,
      ),
    );
  }

  async function assignRequest(requestId: string, technician: string) {
    const { data, error } = await supabase
      .from("requests")
      .update({
        assigned_to: technician,
      })
      .eq("id", requestId)
      .select()
      .single();

    if (error) {
      console.error("Error assigning request:", error);

      return;
    }

    const updatedRequest = mapDatabaseRequest(data as DatabaseRequest);

    setRequests((currentRequests) =>
      currentRequests.map((request) =>
        request.id === requestId ? updatedRequest : request,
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
