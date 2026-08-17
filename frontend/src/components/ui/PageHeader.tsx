type Props = {
  eyebrow?: string;
  title: string;
  description?: string;
};

export default function PageHeader({ eyebrow, title, description }: Props) {
  return (
    <header className="mb-8">
      {eyebrow && (
        <p className="text-sm font-semibold text-blue-700">{eyebrow}</p>
      )}

      <h1 className="mt-2 text-3xl font-bold text-slate-900">{title}</h1>

      {description && (
        <p className="mt-2 max-w-3xl text-slate-600">{description}</p>
      )}
    </header>
  );
}
