import type { User } from "../types/user";

/**
 * Reference personas for local development documentation only.
 * Production authentication uses Supabase Auth + public.profiles.
 */
export const demoUsers: User[] = [
  {
    id: "00000000-0000-4000-8000-000000000001",
    firstName: "Aaron",
    lastName: "Noelke",
    email: "aaron@example.com",
    role: "Facilities Director",
  },
  {
    id: "00000000-0000-4000-8000-000000000002",
    firstName: "Taylor",
    lastName: "Smith",
    email: "teacher@example.com",
    role: "Teacher",
    department: "Elementary School",
  },
  {
    id: "00000000-0000-4000-8000-000000000003",
    firstName: "John",
    lastName: "Davis",
    email: "technician@example.com",
    role: "Technician",
    department: "Facilities",
  },
  {
    id: "00000000-0000-4000-8000-000000000004",
    firstName: "Morgan",
    lastName: "Lee",
    email: "admin@example.com",
    role: "Administrator",
  },
];