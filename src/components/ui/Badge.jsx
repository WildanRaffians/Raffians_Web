import { usePortfolioData } from "../../context/DataContext";
import {
  DEFAULT_PROJECT_CATEGORIES,
  getColorTheme,
} from "../../constants/categories";
import CategoryIcon from "./CategoryIcon";

export default function CategoryBadge({ category }) {
  const { profile } = usePortfolioData();
  const categories = profile?.projectCategories || DEFAULT_PROJECT_CATEGORIES;
  const matched =
    categories.find((c) => c.id === category) ||
    DEFAULT_PROJECT_CATEGORIES.find((c) => c.id === category);

  const label = matched?.label || category || "Other";
  const colorTheme = getColorTheme(matched?.color);

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] font-mono font-medium ${colorTheme.badge}`}
    >
      <CategoryIcon iconKey={matched?.icon} className="w-3 h-3" />
      <span>{label}</span>
    </span>
  );
}