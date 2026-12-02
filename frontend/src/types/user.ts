export type UserRole =
  | "Teacher"
  | "Technician"
  | "Facilities Director"
  | "Administrator";

export interface User {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  role: UserRole;
  department?: string;
}
