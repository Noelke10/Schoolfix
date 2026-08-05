export type RequestStatus =
  | "Awaiting Review"
  | "Open"
  | "In Progress"
  | "Waiting on Parts"
  | "Completed";

export type RequestPriority = "Low" | "Medium" | "High" | "Emergency";

export interface FacilityRequest {
  id: number;
  title: string;
  description: string;
  location: string;
  reportedBy: string;
  reportedAt: string;
  status: RequestStatus;
  priority: RequestPriority;
  assignedTo?: string;
}
export interface FacilityRequest {
  id: number;
  title: string;
  description: string;
  location: string;
  reportedBy: string;
  reportedAt: string;
  status: RequestStatus;
  priority: RequestPriority;
  assignedTo?: string;
  assetId?: string;
}
