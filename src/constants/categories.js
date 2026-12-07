export const CATEGORY_COLORS = {
  indigo: {
    label: "Indigo",
    swatch: "bg-indigo-500",
    badge:
      "bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 border-indigo-500/30",
    iconText: "text-indigo-500",
    iconBox: "bg-indigo-500/10 border-indigo-500/20",
    hoverBorder: "hover:border-indigo-500/40",
  },
  emerald: {
    label: "Emerald",
    swatch: "bg-emerald-500",
    badge:
      "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/30",
    iconText: "text-emerald-500",
    iconBox: "bg-emerald-500/10 border-emerald-500/20",
    hoverBorder: "hover:border-emerald-500/40",
  },
  amber: {
    label: "Amber",
    swatch: "bg-amber-500",
    badge:
      "bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/30",
    iconText: "text-amber-500",
    iconBox: "bg-amber-500/10 border-amber-500/20",
    hoverBorder: "hover:border-amber-500/40",
  },
  sky: {
    label: "Sky",
    swatch: "bg-sky-500",
    badge: "bg-sky-500/10 text-sky-600 dark:text-sky-400 border-sky-500/30",
    iconText: "text-sky-500",
    iconBox: "bg-sky-500/10 border-sky-500/20",
    hoverBorder: "hover:border-sky-500/40",
  },
  rose: {
    label: "Rose",
    swatch: "bg-rose-500",
    badge: "bg-rose-500/10 text-rose-600 dark:text-rose-400 border-rose-500/30",
    iconText: "text-rose-500",
    iconBox: "bg-rose-500/10 border-rose-500/20",
    hoverBorder: "hover:border-rose-500/40",
  },
  violet: {
    label: "Violet",
    swatch: "bg-violet-500",
    badge:
      "bg-violet-500/10 text-violet-600 dark:text-violet-400 border-violet-500/30",
    iconText: "text-violet-500",
    iconBox: "bg-violet-500/10 border-violet-500/20",
    hoverBorder: "hover:border-violet-500/40",
  },
};

export const CATEGORY_ICONS = {
  code: { label: "Code" },
  database: { label: "Database" },
  layers: { label: "Layers" },
  wrench: { label: "Wrench" },
  cpu: { label: "CPU / Hardware" },
  globe: { label: "Web / Globe" },
  smartphone: { label: "Mobile" },
  terminal: { label: "Terminal" },
  sparkles: { label: "AI / Sparkles" },
  palette: { label: "Design" },
};

export const DEFAULT_PROJECT_CATEGORIES = [
  {
    id: "app-dev",
    label: "Application Dev",
    shortLabel: "App Dev",
    color: "indigo",
    icon: "code",
  },
  {
    id: "data",
    label: "Data Related",
    shortLabel: "Data",
    color: "emerald",
    icon: "database",
  },
  {
    id: "else",
    label: "Else / R&D",
    shortLabel: "Others",
    color: "amber",
    icon: "layers",
  },
];

export const DEFAULT_SKILL_CATEGORIES = [
  {
    id: "app-dev",
    title: "Application Development",
    color: "indigo",
    icon: "code",
  },
  {
    id: "data",
    title: "Data & Analytics",
    color: "emerald",
    icon: "database",
  },
  {
    id: "tools",
    title: "Tools, Hardware & Others",
    color: "amber",
    icon: "wrench",
  },
];

export function getColorTheme(colorKey) {
  return CATEGORY_COLORS[colorKey] || CATEGORY_COLORS.indigo;
}

export function slugifyCategoryId(text, existingIds = []) {
  const base =
    text
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "") || "category";

  if (!existingIds.includes(base)) return base;
  let counter = 2;
  while (existingIds.includes(`${base}-${counter}`)) {
    counter += 1;
  }
  return `${base}-${counter}`;
}
