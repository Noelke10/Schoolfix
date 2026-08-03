import type { PMFrequency } from "../types/preventiveMaintenance";

export function calculateNextDueDate(
  completedDate: string,
  frequency: PMFrequency,
): string {
  const nextDate = new Date(`${completedDate}T12:00:00`);

  switch (frequency) {
    case "Weekly":
      nextDate.setDate(nextDate.getDate() + 7);
      break;
    case "Monthly":
      nextDate.setMonth(nextDate.getMonth() + 1);
      break;
    case "Quarterly":
      nextDate.setMonth(nextDate.getMonth() + 3);
      break;
    case "Semiannually":
      nextDate.setMonth(nextDate.getMonth() + 6);
      break;
    case "Annually":
      nextDate.setFullYear(nextDate.getFullYear() + 1);
      break;
  }

  return nextDate.toISOString().split("T")[0];
}

export function getPMDateStatus(
  nextDueDate: string,
): "Upcoming" | "Due" | "Overdue" {
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const dueDate = new Date(`${nextDueDate}T00:00:00`);
  const differenceInDays = Math.ceil(
    (dueDate.getTime() - today.getTime()) / (1000 * 60 * 60 * 24),
  );

  if (differenceInDays < 0) {
    return "Overdue";
  }

  if (differenceInDays <= 7) {
    return "Due";
  }

  return "Upcoming";
}
