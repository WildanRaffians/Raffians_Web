import { motion } from "framer-motion";
import { Calendar, Edit3, Trash2, Plus } from "lucide-react";
import { usePortfolioData } from "../../context/DataContext";
import { useAuth } from "../../context/AuthContext";
import { deleteCollectionItem } from "../../services/firestoreService";

export default function TimelineSection({
  id,
  eyebrow,
  title,
  emptyText,
  deleteLabel,
  items,
  organizationIcon: OrgIcon,
  onAdd,
  onEdit,
}) {
  const { refreshData } = usePortfolioData();
  const { isAdmin } = useAuth();

  const handleDelete = async (item) => {
    if (!window.confirm(`Delete ${deleteLabel} "${item.role}" at ${item.organization}?`)) {
      return;
    }
    try {
      await deleteCollectionItem("experiences", item.id);
      await refreshData();
    } catch (error) {
      alert(`Failed to delete ${deleteLabel}: ` + error.message);
    }
  };

  return (
    <section id={id} className="scroll-mt-28 space-y-8">
      <div className="flex items-end justify-between gap-4">
        <div>
          <p className="text-xs font-mono uppercase tracking-wider text-indigo-500 mb-1">
            {eyebrow}
          </p>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">{title}</h2>
        </div>

        {isAdmin && (
          <button
            onClick={onAdd}
            className="inline-flex items-center gap-1.5 rounded-xl bg-indigo-600/15 hover:bg-indigo-600 text-indigo-400 hover:text-white border border-indigo-500/30 px-3.5 py-2 text-xs font-medium transition cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Add</span>
          </button>
        )}
      </div>

      {items.length === 0 ? (
        <div className="rounded-3xl border border-dashed border-zinc-300 dark:border-zinc-800 p-10 text-center">
          <p className="text-sm text-zinc-500 dark:text-zinc-400">{emptyText}</p>
        </div>
      ) : (
        <div className="relative pl-6 sm:pl-8 border-l-2 border-zinc-200 dark:border-zinc-800 space-y-6">
          {items.map((item, idx) => {
            const points = item.description || [];

            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, x: -12 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.35, delay: idx * 0.05 }}
                className="relative rounded-3xl border border-zinc-200 dark:border-zinc-800 bg-white/70 dark:bg-zinc-900/50 backdrop-blur-md p-5 sm:p-6"
              >
                {/* Titik Timeline */}
                <span className="absolute -left-[33px] sm:-left-[41px] top-7 flex h-4 w-4 items-center justify-center rounded-full bg-indigo-600 ring-4 ring-zinc-50 dark:ring-[#09090B]" />

                {/* Kontrol Admin */}
                {isAdmin && (
                  <div className="flex items-center justify-end gap-1.5 mb-2 sm:mb-0 sm:float-right">
                    <button
                      onClick={() => onEdit(item)}
                      title={`Edit ${deleteLabel}`}
                      className="p-2 rounded-xl bg-zinc-100 dark:bg-zinc-800 text-indigo-500 hover:bg-indigo-600 hover:text-white transition cursor-pointer"
                    >
                      <Edit3 className="w-3.5 h-3.5" />
                    </button>
                    <button
                      onClick={() => handleDelete(item)}
                      title={`Delete ${deleteLabel}`}
                      className="p-2 rounded-xl bg-zinc-100 dark:bg-zinc-800 text-red-500 hover:bg-red-600 hover:text-white transition cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                )}

                <div className="flex flex-wrap items-center gap-2 mb-2">
                  {item.type && (
                    <span className="rounded-full bg-indigo-500/10 border border-indigo-500/30 px-2.5 py-0.5 text-[11px] font-mono text-indigo-500">
                      {item.type}
                    </span>
                  )}
                  <span className="inline-flex items-center gap-1.5 text-xs font-mono text-zinc-500 dark:text-zinc-400">
                    <Calendar className="w-3.5 h-3.5" />
                    <span>
                      {item.startDate} — {item.endDate || "Present"}
                    </span>
                  </span>
                </div>

                <h3 className="text-lg sm:text-xl font-bold text-zinc-900 dark:text-white">
                  {item.role}
                </h3>
                <div className="flex items-center gap-1.5 text-sm font-medium text-zinc-600 dark:text-zinc-300 mt-0.5 mb-4">
                  <OrgIcon className="w-4 h-4 text-zinc-400 shrink-0" />
                  <span>{item.organization}</span>
                </div>

                {points.length > 0 && (
                  <ul className="space-y-2 text-sm text-zinc-600 dark:text-zinc-400 list-disc list-inside leading-relaxed">
                    {points.map((point, i) => (
                      <li key={i}>{point}</li>
                    ))}
                  </ul>
                )}
              </motion.div>
            );
          })}
        </div>
      )}
    </section>
  );
}
