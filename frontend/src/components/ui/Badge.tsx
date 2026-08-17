import type { ReactNode } from "react";

type Props = {
  color?: "blue" | "green" | "amber" | "red" | "gray";
  children: ReactNode;
};

const colors = {
  blue: "bg-blue-100 text-blue-700",
  green: "bg-green-100 text-green-700",
  amber: "bg-amber-100 text-amber-700",
  red: "bg-red-100 text-red-700",
  gray: "bg-slate-200 text-slate-700",
};

export default function Badge({ color = "blue", children }: Props) {
  return (
    <span
      className={`rounded-full px-3 py-1 text-xs font-semibold ${colors[color]}`}
    >
      {children}
    </span>
  );
}
