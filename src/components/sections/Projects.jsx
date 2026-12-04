import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowUpRight,
  Edit3,
  Trash2,
  FolderPlus,
  Image as ImageIcon,
} from "lucide-react";
import { usePortfolioData } from "../../context/DataContext";
import { useAuth } from "../../context/AuthContext";
import { deleteCollectionItem } from "../../services/firestoreService";
import CategoryBadge from "../ui/Badge";

const FILTER_TABS = [
  { id: "all", label: "All Projects" },
  { id: "app-dev", label: "Application Dev" },
  { id: "data", label: "Data Related" },
  { id: "else", label: "Else" },
];

export default function Projects({
  onSelectProject,
  onAddProject,
  onEditProject,
}) {
  const { projects, refreshData } = usePortfolioData();
  const { isAdmin } = useAuth();
  const [activeTab, setActiveTab] = useState("all");

  const filteredProjects =
    activeTab === "all"
      ? projects
      : projects.filter((project) => project.category === activeTab);

  const handleDelete = async (e, project) => {
    e.stopPropagation();
    if (!window.confirm(`Permanently delete project "${project.title}"?`)) {
      return;
    }
    try {
      await deleteCollectionItem("projects", project.id);
      await refreshData();
    } catch (error) {
      alert("Failed to delete project: " + error.message);
    }
  };

  return (
    <section id="projects" className="scroll-mt-28 space-y-6">
      {/* Header & Filter Bar */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <p className="text-xs font-mono uppercase tracking-wider text-indigo-500 mb-1">
            Selected Works
          </p>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">
            Projects & Case Studies
          </h2>
        </div>

        {/* Filter Tabs (Horizontal Scroll di Mobile) */}
        <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-1 sm:pb-0">
          {FILTER_TABS.map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`relative whitespace-nowrap rounded-full px-4 py-2 text-xs font-mono font-medium transition cursor-pointer ${
                  isActive
                    ? "text-white"
                    : "text-zinc-600 dark:text-zinc-400 hover:bg-zinc-200/60 dark:hover:bg-zinc-800/60"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="activeProjectTab"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    className="absolute inset-0 rounded-full bg-indigo-600 -z-10"
                  />
                )}
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Grid Kartu Proyek */}
      {filteredProjects.length === 0 ? (
        <div className="rounded-3xl border border-dashed border-zinc-300 dark:border-zinc-800 p-12 text-center">
          <p className="text-sm text-zinc-500 dark:text-zinc-400 mb-4">
            No projects in this category yet.
          </p>
          {isAdmin && (
            <button
              onClick={onAddProject}
              className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white px-4 py-2.5 text-xs font-medium transition cursor-pointer"
            >
              <FolderPlus className="w-4 h-4" />
              <span>Add First Project</span>
            </button>
          )}
        </div>
      ) : (
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => {
              const thumbnail =
                project.images && project.images.length > 0
                  ? project.images[0]
                  : null;
              const stack = project.techStack || [];

              return (
                <motion.article
                  layout
                  key={project.id}
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.25 }}
                  onClick={() => onSelectProject(project)}
                  className="group relative flex flex-col justify-between rounded-3xl border border-zinc-200 dark:border-zinc-800 bg-white/70 dark:bg-zinc-900/50 hover:border-indigo-500/50 backdrop-blur-md overflow-hidden transition-all cursor-pointer active:scale-[0.99]"
                >
                  {/* Kontrol Cepat Admin */}
                  {isAdmin && (
                    <div className="absolute top-3 right-3 z-20 flex items-center gap-1.5">
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          onEditProject(project);
                        }}
                        title="Edit Project"
                        className="p-2 rounded-xl bg-zinc-950/80 text-indigo-400 hover:bg-indigo-600 hover:text-white border border-zinc-700/80 backdrop-blur-md transition cursor-pointer"
                      >
                        <Edit3 className="w-3.5 h-3.5" />
                      </button>
                      <button
                        onClick={(e) => handleDelete(e, project)}
                        title="Delete Project"
                        className="p-2 rounded-xl bg-zinc-950/80 text-red-400 hover:bg-red-600 hover:text-white border border-zinc-700/80 backdrop-blur-md transition cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  )}

                  <div>
                    {/* Thumbnail */}
                    <div className="relative h-48 sm:h-56 w-full bg-zinc-100 dark:bg-zinc-950 overflow-hidden border-b border-zinc-200/70 dark:border-zinc-800/70">
                      {thumbnail ? (
                        <img
                          src={thumbnail}
                          alt={project.title}
                          className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                      ) : (
                        <div className="h-full w-full flex flex-col items-center justify-center text-zinc-400 dark:text-zinc-600">
                          <ImageIcon className="w-8 h-8 mb-1 opacity-50" />
                          <span className="text-xs font-mono">No Preview</span>
                        </div>
                      )}

                      <div className="absolute bottom-3 left-3">
                        <CategoryBadge category={project.category} />
                      </div>
                    </div>

                    {/* Konten Ringkas */}
                    <div className="p-5 sm:p-6">
                      <div className="flex items-start justify-between gap-2 mb-2">
                        <h3 className="text-lg sm:text-xl font-bold group-hover:text-indigo-500 transition-colors line-clamp-1">
                          {project.title}
                        </h3>
                        <ArrowUpRight className="w-5 h-5 text-zinc-400 group-hover:text-indigo-500 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform shrink-0" />
                      </div>

                      <p className="text-sm text-zinc-600 dark:text-zinc-400 line-clamp-2 leading-relaxed">
                        {project.summary}
                      </p>
                    </div>
                  </div>

                  {/* Tech Stack Tags */}
                  <div className="px-5 sm:px-6 pb-5 pt-1 flex flex-wrap items-center gap-1.5">
                    {stack.slice(0, 4).map((tech) => (
                      <span
                        key={tech}
                        className="rounded-lg bg-zinc-100 dark:bg-zinc-800/80 px-2.5 py-1 text-[11px] font-mono text-zinc-600 dark:text-zinc-300"
                      >
                        {tech}
                      </span>
                    ))}
                    {stack.length > 4 && (
                      <span className="rounded-lg bg-zinc-100 dark:bg-zinc-800/80 px-2 py-1 text-[11px] font-mono text-zinc-400">
                        +{stack.length - 4}
                      </span>
                    )}
                  </div>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </motion.div>
      )}
    </section>
  );
}