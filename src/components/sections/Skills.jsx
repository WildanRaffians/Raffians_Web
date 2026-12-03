import { motion } from "framer-motion";
import { Code2, Database, Wrench, Plus, Trash2, Edit3 } from "lucide-react";
import { usePortfolioData } from "../../context/DataContext";
import { useAuth } from "../../context/AuthContext";
import { deleteCollectionItem } from "../../services/firestoreService";

const SKILL_GROUPS = [
  {
    id: "app-dev",
    title: "Application Development",
    icon: Code2,
    accent: "text-indigo-500",
  },
  {
    id: "data",
    title: "Data & Analytics",
    icon: Database,
    accent: "text-emerald-500",
  },
  {
    id: "tools",
    title: "Tools, Hardware & Others",
    icon: Wrench,
    accent: "text-amber-500",
  },
];

export default function Skills({ onAddSkill, onEditSkill }) {
  const { skills, refreshData } = usePortfolioData();
  const { isAdmin } = useAuth();

  const handleDelete = async (skill) => {
    if (!window.confirm(`Hapus skill "${skill.name}"?`)) return;
    try {
      await deleteCollectionItem("skills", skill.id);
      await refreshData();
    } catch (error) {
      alert("Gagal menghapus skill: " + error.message);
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
            Keahlian & Teknologi
          </h2>
        </div>

        {isAdmin && (
          <button
            onClick={onAddSkill}
            className="inline-flex items-center gap-1.5 rounded-xl bg-indigo-600/15 hover:bg-indigo-600 text-indigo-400 hover:text-white border border-indigo-500/30 px-3.5 py-2 text-xs font-medium transition cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Tambah Skill</span>
          </button>
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {SKILL_GROUPS.map((group, idx) => {
          const Icon = group.icon;
          const groupSkills = skills.filter((s) => s.category === group.id);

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
                    <Icon className={`w-5 h-5 ${group.accent}`} />
                  </div>
                  <h3 className="font-bold text-base">{group.title}</h3>
                </div>

                {groupSkills.length === 0 ? (
                  <p className="text-xs text-zinc-400 italic">
                    Belum ada skill di kategori ini.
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
                              title="Hapus"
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
    </section>
  );
}