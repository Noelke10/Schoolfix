import type { User } from "../types/user";

export const demoUsers: User[] = [
  {
    id: 1,
    firstName: "Aaron",
    lastName: "Noelke",
    email: "aaron@example.com",
    role: "Facilities Director",
  },
  {
    id: 2,
    firstName: "Taylor",
    lastName: "Smith",
    email: "teacher@example.com",
    role: "Teacher",
    department: "Elementary School",
  },
  {
    id: 3,
    firstName: "John",
    lastName: "Davis",
    email: "technician@example.com",
    role: "Technician",
    department: "Facilities",
  },
  {
    id: 4,
    firstName: "Morgan",
    lastName: "Lee",
    email: "admin@example.com",
    role: "Administrator",
  },
];
