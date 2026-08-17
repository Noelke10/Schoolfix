import type { LucideIcon } from "lucide-react";

type Props = {
  icon: LucideIcon;
  title: string;
  description: string;
};

export default function EmptyState({ icon: Icon, title, description }: Props) {
  return (
    <div className="rounded-xl border border-dashed border-slate-300 bg-white p-12 text-center">
      <Icon size={42} className="mx-auto text-slate-400" />

      <h3 className="mt-4 text-xl font-semibold">{title}</h3>

      <p className="mt-2 text-slate-500">{description}</p>
    </div>
  );
}
