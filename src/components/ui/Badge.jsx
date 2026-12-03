import { Code2, Database, Layers } from "lucide-react";

export const CATEGORY_META = {
  "app-dev": {
    label: "Application Dev",
    colorClass:
      "bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 border-indigo-500/30",
    icon: Code2,
  },
  data: {
    label: "Data Related",
    colorClass:
      "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/30",
    icon: Database,
  },
  else: {
    label: "Else / R&D",
    colorClass:
      "bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/30",
    icon: Layers,
  },
};

export default function CategoryBadge({ category }) {
  const meta = CATEGORY_META[category] || CATEGORY_META.else;
  const Icon = meta.icon;

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] font-mono font-medium ${meta.colorClass}`}
    >
      <Icon className="w-3 h-3" />
      <span>{meta.label}</span>
    </span>
  );
}