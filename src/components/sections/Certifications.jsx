import { useState } from "react";
import { motion } from "framer-motion";
import { Award, Calendar, Edit3, Trash2, Plus, ExternalLink, Building2 } from "lucide-react";
import { usePortfolioData } from "../../context/DataContext";
import { useAuth } from "../../context/AuthContext";
import { deleteCollectionItem } from "../../services/firestoreService";
import useIsMobile from "../../hooks/useIsMobile";
import ShowMoreButton from "../ui/ShowMoreButton";

export default function Certifications({ onAddCertification, onEditCertification }) {
  const { experiences, refreshData } = usePortfolioData();
  const { isAdmin } = useAuth();
  const isMobile = useIsMobile();
  const [showAllMobile, setShowAllMobile] = useState(false);

  const certItems = experiences.filter((item) => item.type === "Certification");
  const visibleCerts =
    isMobile && !showAllMobile ? certItems.slice(0, 2) : certItems;
  const hasMoreOnMobile = isMobile && certItems.length > 2;

  const handleDelete = async (cert) => {
    if (!window.confirm(`Delete certification "${cert.role}" from ${cert.organization}?`)) {
      return;
    }
    try {
      await deleteCollectionItem("experiences", cert.id);
      await refreshData();
    } catch (error) {
      alert("Failed to delete certification: " + error.message);
    }
  };

  return (
    <section id="certifications" className="scroll-mt-28 space-y-8">
      <div className="flex items-end justify-between gap-4">
        <div>
          <p className="text-xs font-mono uppercase tracking-wider text-indigo-500 mb-1">
            Credentials & Licenses
          </p>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">
            Certifications
          </h2>
        </div>

        {isAdmin && (
          <button
            onClick={onAddCertification}
            className="inline-flex items-center gap-1.5 rounded-xl bg-indigo-600/15 hover:bg-indigo-600 text-indigo-400 hover:text-white border border-indigo-500/30 px-3.5 py-2 text-xs font-medium transition cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Add</span>
          </button>
        )}
      </div>

      {certItems.length === 0 ? (
        <div className="rounded-3xl border border-dashed border-zinc-300 dark:border-zinc-800 p-10 text-center">
          <p className="text-sm text-zinc-500 dark:text-zinc-400">
            No certifications added yet.
          </p>
        </div>
      ) : (
        <>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {visibleCerts.map((cert, idx) => {
            const points = cert.description || [];

            return (
              <motion.div
                key={cert.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.35, delay: idx * 0.06 }}
                className="group relative rounded-3xl border border-zinc-200 dark:border-zinc-800 bg-white/70 dark:bg-zinc-900/50 hover:border-amber-500/40 backdrop-blur-md p-6 flex flex-col justify-between transition-colors"
              >
                <div>
                  <div className="flex items-start justify-between gap-3 mb-4">
                    <div className="p-2.5 rounded-2xl bg-amber-500/10 border border-amber-500/20 text-amber-500">
                      <Award className="w-5 h-5" />
                    </div>

                    <div className="flex items-center gap-1.5">
                      {isAdmin && (
                        <>
                          <button
                            onClick={() => onEditCertification(cert)}
                            title="Edit Certification"
                            className="p-2 rounded-xl bg-zinc-100 dark:bg-zinc-800 text-indigo-500 hover:bg-indigo-600 hover:text-white transition cursor-pointer"
                          >
                            <Edit3 className="w-3.5 h-3.5" />
                          </button>
                          <button
                            onClick={() => handleDelete(cert)}
                            title="Delete Certification"
                            className="p-2 rounded-xl bg-zinc-100 dark:bg-zinc-800 text-red-500 hover:bg-red-600 hover:text-white transition cursor-pointer"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </>
                      )}
                    </div>
                  </div>

                  <div className="inline-flex items-center gap-1.5 text-xs font-mono text-zinc-500 dark:text-zinc-400 mb-2">
                    <Calendar className="w-3.5 h-3.5" />
                    <span>
                      {cert.startDate}
                      {cert.endDate ? ` — ${cert.endDate}` : ""}
                    </span>
                  </div>

                  <h3 className="text-base sm:text-lg font-bold text-zinc-900 dark:text-white leading-snug">
                    {cert.role}
                  </h3>

                  <div className="flex items-center gap-1.5 text-sm font-medium text-zinc-600 dark:text-zinc-300 mt-1 mb-3">
                    <Building2 className="w-4 h-4 text-zinc-400 shrink-0" />
                    <span>{cert.organization}</span>
                  </div>

                  {points.length > 0 && (
                    <ul className="space-y-1.5 text-xs sm:text-sm text-zinc-600 dark:text-zinc-400 list-disc list-inside leading-relaxed mb-4">
                      {points.map((point, i) => (
                        <li key={i}>{point}</li>
                      ))}
                    </ul>
                  )}
                </div>

                {cert.credentialUrl && (
                  <div className="pt-4 mt-2 border-t border-zinc-200/70 dark:border-zinc-800/70">
                    <a
                      href={cert.credentialUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-mono font-medium text-indigo-500 hover:text-indigo-400 transition"
                    >
                      <span>View Credential</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  </div>
                )}
              </motion.div>
            );
            })}
          </div>

          {hasMoreOnMobile && (
            <ShowMoreButton
              expanded={showAllMobile}
              remainingCount={certItems.length - 2}
              onToggle={() => setShowAllMobile((prev) => !prev)}
            />
          )}
        </>
      )}
    </section>
  );
}
