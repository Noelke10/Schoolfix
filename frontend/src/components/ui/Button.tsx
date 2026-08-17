import type { ButtonHTMLAttributes, ReactNode } from "react";

type Variant = "primary" | "secondary" | "success" | "danger" | "ghost";

type Props = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: Variant;
  icon?: ReactNode;
};

const variants = {
  primary: "bg-blue-600 hover:bg-blue-700 text-white",
  secondary:
    "border border-slate-300 bg-white hover:bg-slate-100 text-slate-800",
  success: "bg-green-600 hover:bg-green-700 text-white",
  danger: "bg-red-600 hover:bg-red-700 text-white",
  ghost: "hover:bg-slate-100 text-slate-700",
};

export default function Button({
  variant = "primary",
  icon,
  children,
  className = "",
  ...props
}: Props) {
  return (
    <button
      {...props}
      className={`inline-flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-semibold transition ${variants[variant]} ${className}`}
    >
      {icon}
      {children}
    </button>
  );
}
