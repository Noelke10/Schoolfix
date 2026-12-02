import type { User, UserRole } from "../types/user";

const VALID_ROLES: UserRole[] = [
  "Teacher",
  "Technician",
  "Facilities Director",
  "Administrator",
];

export type ProfileRow = {
  id: string;
  first_name: string;
  last_name: string;
  email: string;
  role: string;
  department: string | null;
};

export function mapProfileToUser(row: ProfileRow): User | null {
  if (!VALID_ROLES.includes(row.role as UserRole)) {
    console.error("Profile has unsupported role:", row.role);

    return null;
  }

  return {
    id: row.id,
    firstName: row.first_name,
    lastName: row.last_name,
    email: row.email,
    role: row.role as UserRole,
    department: row.department ?? undefined,
  };
}

export function getInvalidCredentialsMessage(): string {
  return "Invalid email or password. Please try again.";
}

export function getMissingProfileMessage(): string {
  return "Your account is missing a SchoolFix profile. Contact your facilities administrator.";
}

export function getAuthFailureMessage(): string {
  return "We could not sign you in. Please check your connection and try again.";
}