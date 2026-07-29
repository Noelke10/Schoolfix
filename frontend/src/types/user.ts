export type UserRole =
  | "Teacher"
  | "Technician"
  | "Facilities Director"
  | "Administrator";

export interface User {
  id: number;
  firstName: string;
  lastName: string;
  email: string;
  role: UserRole;
  department?: string;
}
