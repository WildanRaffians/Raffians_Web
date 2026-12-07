import { useState } from "react";
import {
  X,
  Plus,
  Trash2,
  Save,
  Loader2,
  ArrowUp,
  ArrowDown,
  RotateCcw,
} from "lucide-react";
import { usePortfolioData } from "../../context/DataContext";
import { updateProfileData } from "../../services/firestoreService";
import {
  CATEGORY_COLORS,
  CATEGORY_ICONS,
  DEFAULT_PROJECT_CATEGORIES,
  DEFAULT_SKILL_CATEGORIES,
  getColorTheme,
  slugifyCategoryId,
} from "../../constants/categories";
import CategoryIcon from "../ui/CategoryIcon";

export default function CategoryManagerModal({ mode, onClose }) {
  const { profile, projects, skills, refreshData } = usePortfolioData();
  const isProject = mode === "project";

  const initialCategories = isProject
    ? profile?.projectCategories || DEFAULT_PROJECT_CATEGORIES
    : profile?.skillCategories || DEFAULT_SKILL_CATEGORIES;

  const [categories, setCategories] = useState(() =>
    initialCategories.map((c) => ({ ...c }))
  );
  const [newName, setNewName] = useState("");
  const [newShortLabel, setNewShortLabel] = useState("");
  const [newColor, setNewColor] = useState("sky");
  const [newIcon, setNewIcon] = useState("sparkles");
  const [saving, setSaving] = useState(false);

  const countUsage = (catId) => {
    const list = isProject ? projects : skills;
    return list.filter((item) => item.category === catId).length;
  };

  const handleUpdateField = (idx, field, value) => {
    setCategories((prev) =>
      prev.map((cat, i) => (i === idx ? { ...cat, [field]: value } : cat))
    );
  };

  const handleMove = (idx, direction) => {
    const targetIdx = idx + direction;
    if (targetIdx < 0 || targetIdx >= categories.length) return;
    setCategories((prev) => {
      const next = [...prev];
      const [moved] = next.splice(idx, 1);
      next.splice(targetIdx, 0, moved);
      return next;
    });
  };

  const handleDelete = (idx) => {
    const target = categories[idx];
    if (categories.length <= 1) {
      alert("At least one category must remain.");
      return;
    }
    const usedCount = countUsage(target.id);
    if (
      usedCount > 0 &&
      !window.confirm(
        `${usedCount} ${isProject ? "project(s)" : "skill(s)"} currently use "${
          isProject ? target.label : target.title
        }". Delete this category anyway?`
      )
    ) {
      return;
    }
    setCategories((prev) => prev.filter((_, i) => i !== idx));
  };

  const handleAddCategory = () => {
    const trimmed = newName.trim();
    if (!trimmed) return;

    const existingIds = categories.map((c) => c.id);
    const id = slugifyCategoryId(trimmed, existingIds);

    const newCat = isProject
      ? {
          id,
          label: trimmed,
          shortLabel: newShortLabel.trim() || trimmed,
          color: newColor,
          icon: newIcon,
        }
      : {
          id,
          title: trimmed,
          color: newColor,
          icon: newIcon,
        };

    setCategories((prev) => [...prev, newCat]);
    setNewName("");
    setNewShortLabel("");
  };

  const handleResetDefaults = () => {
    if (!window.confirm("Reset categories back to default presets?")) return;
    const defaults = isProject
      ? DEFAULT_PROJECT_CATEGORIES
      : DEFAULT_SKILL_CATEGORIES;
    setCategories(defaults.map((c) => ({ ...c })));
  };

  const handleSave = async (e) => {
    e.preventDefault();
    const cleaned = categories
      .map((cat) =>
        isProject
          ? {
              ...cat,
              label: (cat.label || "").trim(),
              shortLabel: (cat.shortLabel || cat.label || "").trim(),
            }
          : {
              ...cat,
              title: (cat.title || "").trim(),
            }
      )
      .filter((cat) => (isProject ? cat.label : cat.title));

    if (cleaned.length === 0) {
      alert("Please keep at least one valid category.");
      return;
    }

    setSaving(true);
    try {
      await updateProfileData(
        isProject
          ? { projectCategories: cleaned }
          : { skillCategories: cleaned }
      );
      await refreshData();
      onClose();
    } catch (error) {
      alert("Failed to save categories: " + error.message);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/75 backdrop-blur-sm sm:p-4">
      <div className="w-full h-[90vh] sm:h-auto sm:max-h-[90vh] sm:max-w-2xl flex flex-col rounded-t-3xl sm:rounded-3xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 shadow-2xl overflow-hidden">
        <div className="flex items-center justify-between px-6 py-4 border-b border-zinc-200 dark:border-zinc-800 shrink-0">
          <div>
            <h3 className="font-semibold text-lg">
              {isProject ? "Manage Project Categories" : "Manage Skill Categories"}
            </h3>
            <p className="text-xs text-zinc-500 dark:text-zinc-400">
              Rename, reorder, customize icons/colors, or add new categories.
            </p>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-xl text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-900 transition cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSave} className="flex-1 overflow-y-auto p-6 space-y-5">
          {/* Existing Categories */}
          <div className="space-y-3">
            {categories.map((cat, idx) => {
              const colorTheme = getColorTheme(cat.color);
              const usage = countUsage(cat.id);

              return (
                <div
                  key={cat.id}
                  className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50/80 dark:bg-zinc-900/50 p-3.5 space-y-3"
                >
                  <div className="flex flex-wrap items-center gap-2.5">
                    <div
                      className={`w-9 h-9 rounded-xl border ${colorTheme.iconBox} flex items-center justify-center shrink-0`}
                    >
                      <CategoryIcon
                        iconKey={cat.icon}
                        className={`w-4 h-4 ${colorTheme.iconText}`}
                      />
                    </div>

                    <input
                      type="text"
                      required
                      value={isProject ? cat.label : cat.title}
                      onChange={(e) =>
                        handleUpdateField(
                          idx,
                          isProject ? "label" : "title",
                          e.target.value
                        )
                      }
                      placeholder="Category name"
                      className="flex-1 min-w-[160px] rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-2 text-sm focus:border-indigo-500 focus:outline-none"
                    />

                    {isProject && (
                      <input
                        type="text"
                        value={cat.shortLabel || ""}
                        onChange={(e) =>
                          handleUpdateField(idx, "shortLabel", e.target.value)
                        }
                        placeholder="Short label"
                        title="Short label for Hero stats card"
                        className="w-28 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-2 text-xs font-mono focus:border-indigo-500 focus:outline-none"
                      />
                    )}

                    <div className="flex items-center gap-1">
                      <button
                        type="button"
                        onClick={() => handleMove(idx, -1)}
                        disabled={idx === 0}
                        title="Move up"
                        className="p-2 rounded-lg text-zinc-400 hover:bg-zinc-200 dark:hover:bg-zinc-800 disabled:opacity-30 transition cursor-pointer"
                      >
                        <ArrowUp className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => handleMove(idx, 1)}
                        disabled={idx === categories.length - 1}
                        title="Move down"
                        className="p-2 rounded-lg text-zinc-400 hover:bg-zinc-200 dark:hover:bg-zinc-800 disabled:opacity-30 transition cursor-pointer"
                      >
                        <ArrowDown className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDelete(idx)}
                        title="Delete category"
                        className="p-2 rounded-lg text-red-400 hover:bg-red-500/15 transition cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <select
                        value={cat.icon || "code"}
                        onChange={(e) =>
                          handleUpdateField(idx, "icon", e.target.value)
                        }
                        className="rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-2.5 py-1.5 text-xs focus:border-indigo-500 focus:outline-none"
                      >
                        {Object.entries(CATEGORY_ICONS).map(([key, item]) => (
                          <option key={key} value={key}>
                            Icon: {item.label}
                          </option>
                        ))}
                      </select>

                      <div className="flex items-center gap-1.5">
                        {Object.entries(CATEGORY_COLORS).map(([key, item]) => (
                          <button
                            key={key}
                            type="button"
                            onClick={() => handleUpdateField(idx, "color", key)}
                            title={item.label}
                            className={`w-5 h-5 rounded-full ${item.swatch} transition cursor-pointer ${
                              cat.color === key
                                ? "ring-2 ring-offset-2 ring-zinc-900 dark:ring-white dark:ring-offset-zinc-900 scale-110"
                                : "opacity-60 hover:opacity-100"
                            }`}
                          />
                        ))}
                      </div>
                    </div>

                    <span className="text-[11px] font-mono text-zinc-400">
                      ID: {cat.id} • {usage} item{usage === 1 ? "" : "s"}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Add New Category */}
          <div className="rounded-2xl border border-dashed border-zinc-300 dark:border-zinc-700 p-4 space-y-3">
            <p className="text-xs font-mono uppercase tracking-wider text-zinc-500">
              Add New Category
            </p>
            <div className="flex flex-wrap items-center gap-2">
              <input
                type="text"
                value={newName}
                onChange={(e) => setNewName(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    e.preventDefault();
                    handleAddCategory();
                  }
                }}
                placeholder={
                  isProject
                    ? "e.g., Mobile Apps, AI / ML"
                    : "e.g., Cloud & DevOps"
                }
                className="flex-1 min-w-[180px] rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/60 px-3 py-2 text-sm focus:border-indigo-500 focus:outline-none"
              />

              {isProject && (
                <input
                  type="text"
                  value={newShortLabel}
                  onChange={(e) => setNewShortLabel(e.target.value)}
                  placeholder="Short label (optional)"
                  className="w-36 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/60 px-3 py-2 text-xs font-mono focus:border-indigo-500 focus:outline-none"
                />
              )}

              <select
                value={newIcon}
                onChange={(e) => setNewIcon(e.target.value)}
                className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/60 px-2.5 py-2 text-xs focus:border-indigo-500 focus:outline-none"
              >
                {Object.entries(CATEGORY_ICONS).map(([key, item]) => (
                  <option key={key} value={key}>
                    {item.label}
                  </option>
                ))}
              </select>

              <select
                value={newColor}
                onChange={(e) => setNewColor(e.target.value)}
                className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/60 px-2.5 py-2 text-xs focus:border-indigo-500 focus:outline-none"
              >
                {Object.entries(CATEGORY_COLORS).map(([key, item]) => (
                  <option key={key} value={key}>
                    {item.label}
                  </option>
                ))}
              </select>

              <button
                type="button"
                onClick={handleAddCategory}
                className="inline-flex items-center gap-1.5 rounded-xl bg-zinc-900 dark:bg-zinc-800 hover:bg-indigo-600 text-white px-3.5 py-2 text-xs font-medium transition cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Add</span>
              </button>
            </div>
          </div>

          <div className="pt-4 border-t border-zinc-200 dark:border-zinc-800 flex flex-wrap items-center justify-between gap-3">
            <button
              type="button"
              onClick={handleResetDefaults}
              className="inline-flex items-center gap-1.5 rounded-xl px-3 py-2 text-xs font-medium text-zinc-500 hover:bg-zinc-100 dark:hover:bg-zinc-900 transition cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset Defaults</span>
            </button>

            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={onClose}
                className="rounded-xl px-4 py-2.5 text-sm font-medium text-zinc-500 hover:bg-zinc-100 dark:hover:bg-zinc-900 transition cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={saving}
                className="flex items-center gap-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-medium px-6 py-2.5 text-sm transition disabled:opacity-50 cursor-pointer"
              >
                {saving ? (
                  <Loader2 className="w-4 h-4 animate-spin" />
                ) : (
                  <Save className="w-4 h-4" />
                )}
                <span>Save Categories</span>
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
