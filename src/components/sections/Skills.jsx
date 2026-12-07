import { useState } from "react";
import { motion } from "framer-motion";
import { Plus, Trash2, Edit3, Tags } from "lucide-react";
import { usePortfolioData } from "../../context/DataContext";
import { useAuth } from "../../context/AuthContext";
import { deleteCollectionItem } from "../../services/firestoreService";
import {
  DEFAULT_SKILL_CATEGORIES,
  getColorTheme,
} from "../../constants/categories";
import useIsMobile from "../../hooks/useIsMobile";
import CategoryIcon from "../ui/CategoryIcon";
import ShowMoreButton from "../ui/ShowMoreButton";

export default function Skills({
  onAddSkill,
  onEditSkill,
  onManageCategories,
}) {
  const { profile, skills, refreshData } = usePortfolioData();
  const { isAdmin } = useAuth();
  const isMobile = useIsMobile();
  const [showAllMobile, setShowAllMobile] = useState(false);

  const skillGroups = profile?.skillCategories || DEFAULT_SKILL_CATEGORIES;
  const knownIds = new Set(skillGroups.map((g) => g.id));
  const orphanedSkills = skills.filter((s) => !knownIds.has(s.category));
  const displayGroups =
    orphanedSkills.length > 0
      ? [
          ...skillGroups,
          {
            id: "__uncategorized",
            title: "Other Skills",
            color: "violet",
            icon: "layers",
            isOrphanGroup: true,
          },
        ]
      : skillGroups;

  const visibleGroups =
    isMobile && !showAllMobile ? displayGroups.slice(0, 2) : displayGroups;
  const hasMoreOnMobile = isMobile && displayGroups.length > 2;

  const handleDelete = async (skill) => {
    if (!window.confirm(`Delete skill "${skill.name}"?`)) return;
    try {
      await deleteCollectionItem("skills", skill.id);
      await refreshData();
    } catch (error) {
      alert("Failed to delete skill: " + error.message);
    }
  };

  return (
    <section id="skills" className="scroll-mt-28 space-y-8">
      <div className="flex items-end justify-between gap-4">
        <div>
          <p className="text-xs font-mono uppercase tracking-wider text-indigo-500 mb-1">
            Tech Stack & Capabilities
          </p>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">
            Skills & Technologies
          </h2>
        </div>

        {isAdmin && (
          <div className="flex items-center gap-2">
            <button
              onClick={onManageCategories}
              title="Manage Skill Categories"
              className="inline-flex items-center gap-1.5 rounded-xl bg-zinc-100 dark:bg-zinc-900 hover:bg-indigo-600/15 text-zinc-600 dark:text-zinc-300 hover:text-indigo-400 border border-zinc-200 dark:border-zinc-800 hover:border-indigo-500/30 px-3.5 py-2 text-xs font-medium transition cursor-pointer"
            >
              <Tags className="w-3.5 h-3.5" />
              <span>Categories</span>
            </button>
            <button
              onClick={onAddSkill}
              className="inline-flex items-center gap-1.5 rounded-xl bg-indigo-600/15 hover:bg-indigo-600 text-indigo-400 hover:text-white border border-indigo-500/30 px-3.5 py-2 text-xs font-medium transition cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Add Skill</span>
            </button>
          </div>
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {visibleGroups.map((group, idx) => {
          const colorTheme = getColorTheme(group.color);
          const groupSkills = group.isOrphanGroup
            ? orphanedSkills
            : skills.filter((s) => s.category === group.id);

          return (
            <motion.div
              key={group.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.35, delay: idx * 0.08 }}
              className="rounded-3xl border border-zinc-200 dark:border-zinc-800 bg-white/70 dark:bg-zinc-900/50 backdrop-blur-md p-6 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center gap-2.5 mb-5">
                  <div className="p-2.5 rounded-2xl bg-zinc-100 dark:bg-zinc-950 border border-zinc-200/70 dark:border-zinc-800">
                    <CategoryIcon
                      iconKey={group.isOrphanGroup ? "layers" : group.icon}
                      className={`w-5 h-5 ${colorTheme.iconText}`}
                    />
                  </div>
                  <h3 className="font-bold text-base">{group.title}</h3>
                </div>

                {groupSkills.length === 0 ? (
                  <p className="text-xs text-zinc-400 italic">
                    No skills in this category yet.
                  </p>
                ) : (
                  <div className="flex flex-wrap gap-2">
                    {groupSkills.map((skill) => (
                      <div
                        key={skill.id}
                        className="group relative inline-flex items-center gap-2 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50/90 dark:bg-zinc-950/70 px-3 py-2 text-xs font-mono text-zinc-700 dark:text-zinc-200"
                      >
                        <span>{skill.name}</span>
                        {skill.level && (
                          <span className="text-[10px] text-zinc-400">
                            • {skill.level}
                          </span>
                        )}

                        {isAdmin && (
                          <div className="flex items-center gap-1 ml-1 pl-1.5 border-l border-zinc-300 dark:border-zinc-700">
                            <button
                              onClick={() => onEditSkill(skill)}
                              className="text-indigo-400 hover:text-indigo-300 cursor-pointer"
                              title="Edit"
                            >
                              <Edit3 className="w-3 h-3" />
                            </button>
                            <button
                              onClick={() => handleDelete(skill)}
                              className="text-red-400 hover:text-red-300 cursor-pointer"
                              title="Delete"
                            >
                              <Trash2 className="w-3 h-3" />
                            </button>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </motion.div>
          );
        })}
      </div>

      {hasMoreOnMobile && (
        <ShowMoreButton
          expanded={showAllMobile}
          remainingCount={displayGroups.length - 2}
          onToggle={() => setShowAllMobile((prev) => !prev)}
        />
      )}
    </section>
  );
}