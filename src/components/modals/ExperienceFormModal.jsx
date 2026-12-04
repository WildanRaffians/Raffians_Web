import { useState, useEffect } from "react";
import { X, Loader2, Save } from "lucide-react";
import { usePortfolioData } from "../../context/DataContext";
import {
  addCollectionItem,
  updateCollectionItem,
} from "../../services/firestoreService";

export default function ExperienceFormModal({
  isOpen,
  onClose,
  initialData,
  defaultType = "Internship",
}) {
  const { refreshData } = usePortfolioData();
  const [formData, setFormData] = useState({
    role: "",
    organization: "",
    type: defaultType,
    startDate: "",
    endDate: "",
    credentialUrl: "",
    descriptionText: "",
    order: 1,
  });
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (isOpen) {
      if (initialData) {
        setFormData({
          role: initialData.role || "",
          organization: initialData.organization || "",
          type: initialData.type || defaultType,
          startDate: initialData.startDate || "",
          endDate: initialData.endDate || "",
          credentialUrl: initialData.credentialUrl || "",
          descriptionText: (initialData.description || []).join("\n"),
          order: initialData.order ?? 1,
        });
      } else {
        setFormData({
          role: "",
          organization: "",
          type: defaultType,
          startDate: "",
          endDate: "",
          credentialUrl: "",
          descriptionText: "",
          order: 1,
        });
      }
    }
  }, [initialData, isOpen, defaultType]);

  if (!isOpen) return null;

  const isEducation = formData.type === "Education";
  const isCertification = formData.type === "Certification";
  const modalTitle = initialData
    ? isEducation
      ? "Edit Education"
      : isCertification
      ? "Edit Certification"
      : "Edit Experience"
    : isEducation
    ? "Add New Education"
    : isCertification
    ? "Add New Certification"
    : "Add New Experience";

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      const payload = {
        role: formData.role,
        organization: formData.organization,
        type: formData.type,
        startDate: formData.startDate,
        endDate: formData.endDate,
        credentialUrl: formData.credentialUrl,
        description: formData.descriptionText
          .split("\n")
          .map((line) => line.trim())
          .filter(Boolean),
        order: Number(formData.order) || 1,
      };

      if (initialData?.id) {
        await updateCollectionItem("experiences", initialData.id, payload);
      } else {
        await addCollectionItem("experiences", payload);
      }

      await refreshData();
      onClose();
    } catch (error) {
      alert("Failed to save entry: " + error.message);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/75 backdrop-blur-sm sm:p-4">
      <div className="w-full h-[90vh] sm:h-auto sm:max-h-[90vh] sm:max-w-xl flex flex-col rounded-t-3xl sm:rounded-3xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 shadow-2xl overflow-hidden">
        <div className="flex items-center justify-between px-6 py-4 border-b border-zinc-200 dark:border-zinc-800 shrink-0">
          <h3 className="font-semibold text-lg">{modalTitle}</h3>
          <button
            onClick={onClose}
            className="p-2 rounded-xl text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-900 transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="flex-1 overflow-y-auto p-6 space-y-4">
          <div>
            <label className="block text-xs font-medium text-zinc-500 mb-1.5">
              {isEducation
                ? "Degree / Major *"
                : isCertification
                ? "Certification Name *"
                : "Role / Position *"}
            </label>
            <input
              type="text"
              required
              value={formData.role}
              onChange={(e) => setFormData({ ...formData, role: e.target.value })}
              placeholder={
                isEducation
                  ? "e.g., B.S. in Computer Science"
                  : isCertification
                  ? "e.g., Web Development Fundamentals"
                  : "e.g., Full Stack Developer Intern"
              }
              className="w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/60 px-4 py-2.5 text-sm focus:border-indigo-500 focus:outline-none"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="sm:col-span-2">
              <label className="block text-xs font-medium text-zinc-500 mb-1.5">
                Organization / Company / University *
              </label>
              <input
                type="text"
                required
                value={formData.organization}
                onChange={(e) =>
                  setFormData({ ...formData, organization: e.target.value })
                }
                placeholder="Company, issuer, or institution name"
                className="w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/60 px-4 py-2.5 text-sm focus:border-indigo-500 focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-zinc-500 mb-1.5">
                Type
              </label>
              <select
                value={formData.type}
                onChange={(e) => setFormData({ ...formData, type: e.target.value })}
                className="w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/60 px-3 py-2.5 text-sm focus:border-indigo-500 focus:outline-none"
              >
                <option value="Work">Work</option>
                <option value="Internship">Internship</option>
                <option value="Organization">Organization</option>
                <option value="Education">Education</option>
                <option value="Certification">Certification</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-3">
            <div>
              <label className="block text-xs font-medium text-zinc-500 mb-1.5">
                Start *
              </label>
              <input
                type="text"
                required
                value={formData.startDate}
                onChange={(e) =>
                  setFormData({ ...formData, startDate: e.target.value })
                }
                placeholder="Jan 2026"
                className="w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/60 px-3 py-2.5 text-sm focus:border-indigo-500 focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-zinc-500 mb-1.5">
                End
              </label>
              <input
                type="text"
                value={formData.endDate}
                onChange={(e) =>
                  setFormData({ ...formData, endDate: e.target.value })
                }
                placeholder="Present"
                className="w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/60 px-3 py-2.5 text-sm focus:border-indigo-500 focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-zinc-500 mb-1.5">
                Order
              </label>
              <input
                type="number"
                value={formData.order}
                onChange={(e) =>
                  setFormData({ ...formData, order: e.target.value })
                }
                className="w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/60 px-3 py-2.5 text-sm focus:border-indigo-500 focus:outline-none"
              />
            </div>
          </div>

          {isCertification && (
            <div>
              <label className="block text-xs font-medium text-zinc-500 mb-1.5">
                Credential / Certificate URL (Optional)
              </label>
              <input
                type="url"
                value={formData.credentialUrl}
                onChange={(e) =>
                  setFormData({ ...formData, credentialUrl: e.target.value })
                }
                placeholder="https://www.dicoding.com/certificates/..."
                className="w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/60 px-4 py-2.5 text-sm focus:border-indigo-500 focus:outline-none"
              />
            </div>
          )}

          <div>
            <label className="block text-xs font-medium text-zinc-500 mb-1.5">
              Description & Achievements (1 line = 1 bullet point)
            </label>
            <textarea
              rows={4}
              value={formData.descriptionText}
              onChange={(e) =>
                setFormData({ ...formData, descriptionText: e.target.value })
              }
              placeholder={"Developed a React-based monitoring dashboard\nOptimized database queries by 40%"}
              className="w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/60 px-4 py-2.5 text-sm focus:border-indigo-500 focus:outline-none"
            />
          </div>

          <div className="pt-4 border-t border-zinc-200 dark:border-zinc-800 flex justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              className="rounded-xl px-4 py-2.5 text-sm font-medium text-zinc-500 hover:bg-zinc-100 dark:hover:bg-zinc-900 transition"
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
              <span>Save</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}