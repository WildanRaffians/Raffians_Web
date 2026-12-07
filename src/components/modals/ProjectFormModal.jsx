import { useState, useEffect } from "react";
import { X, Upload, Loader2, Save, Trash2, Plus } from "lucide-react";
import { usePortfolioData } from "../../context/DataContext";
import {
  addCollectionItem,
  updateCollectionItem,
} from "../../services/firestoreService";
import { uploadImageToCloudinary } from "../../services/cloudinaryService";
import { DEFAULT_PROJECT_CATEGORIES } from "../../constants/categories";

export default function ProjectFormModal({ isOpen, onClose, initialData }) {
  const { profile, refreshData } = usePortfolioData();
  const projectCategories =
    profile?.projectCategories || DEFAULT_PROJECT_CATEGORIES;
  const defaultCategoryId = projectCategories[0]?.id || "app-dev";

  const [formData, setFormData] = useState({
    title: "",
    category: defaultCategoryId,
    summary: "",
    problem: "",
    solution: "",
    featuresText: "",
    techStackText: "",
    images: [],
    liveUrl: "",
    repoUrl: "",
    order: 1,
  });
  const [imageUrlInput, setImageUrlInput] = useState("");
  const [uploading, setUploading] = useState(false);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (isOpen) {
      if (initialData) {
        setFormData({
          title: initialData.title || "",
          category: initialData.category || defaultCategoryId,
          summary: initialData.summary || "",
          problem: initialData.problem || "",
          solution: initialData.solution || "",
          featuresText: (initialData.features || []).join("\n"),
          techStackText: (initialData.techStack || []).join(", "),
          images: initialData.images || [],
          liveUrl: initialData.liveUrl || "",
          repoUrl: initialData.repoUrl || "",
          order: initialData.order ?? 1,
        });
      } else {
        setFormData({
          title: "",
          category: defaultCategoryId,
          summary: "",
          problem: "",
          solution: "",
          featuresText: "",
          techStackText: "",
          images: [],
          liveUrl: "",
          repoUrl: "",
          order: 1,
        });
      }
      setImageUrlInput("");
    }
  }, [initialData, isOpen, defaultCategoryId]);

  if (!isOpen) return null;

  const handleFileUpload = async (e) => {
    const files = Array.from(e.target.files || []);
    if (files.length === 0) return;

    setUploading(true);
    try {
      const uploadedUrls = await Promise.all(
        files.map((file) => uploadImageToCloudinary(file))
      );
      setFormData((prev) => ({
        ...prev,
        images: [...prev.images, ...uploadedUrls],
      }));
    } catch (error) {
      alert(error.message || "Failed to upload image.");
    } finally {
      setUploading(false);
    }
  };

  const handleAddImageUrl = () => {
    if (!imageUrlInput.trim()) return;
    setFormData((prev) => ({
      ...prev,
      images: [...prev.images, imageUrlInput.trim()],
    }));
    setImageUrlInput("");
  };

  const handleRemoveImage = (index) => {
    setFormData((prev) => ({
      ...prev,
      images: prev.images.filter((_, idx) => idx !== index),
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      const payload = {
        title: formData.title,
        category: formData.category,
        summary: formData.summary,
        problem: formData.problem,
        solution: formData.solution,
        features: formData.featuresText
          .split("\n")
          .map((item) => item.trim())
          .filter(Boolean),
        techStack: formData.techStackText
          .split(",")
          .map((item) => item.trim())
          .filter(Boolean),
        images: formData.images,
        liveUrl: formData.liveUrl,
        repoUrl: formData.repoUrl,
        order: Number(formData.order) || 1,
      };

      if (initialData?.id) {
        await updateCollectionItem("projects", initialData.id, payload);
      } else {
        await addCollectionItem("projects", payload);
      }

      await refreshData();
      onClose();
    } catch (error) {
      alert("Failed to save project: " + error.message);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/75 backdrop-blur-sm sm:p-4">
      <div className="w-full h-[94vh] sm:h-auto sm:max-h-[90vh] sm:max-w-3xl flex flex-col rounded-t-3xl sm:rounded-3xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 shadow-2xl overflow-hidden">
        <div className="flex items-center justify-between px-6 py-4 border-b border-zinc-200 dark:border-zinc-800 shrink-0">
          <h3 className="font-semibold text-lg">
            {initialData ? "Edit Project" : "Add New Project"}
          </h3>
          <button
            onClick={onClose}
            className="p-2 rounded-xl text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-900 transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="flex-1 overflow-y-auto p-6 space-y-5">
          {/* Judul, Kategori, & Urutan */}
          <div className="grid grid-cols-1 sm:grid-cols-12 gap-4">
            <div className="sm:col-span-6">
              <label className="block text-xs font-medium text-zinc-500 mb-1.5">
                Project Title *
              </label>
              <input
                type="text"
                required
                value={formData.title}
                onChange={(e) =>
                  setFormData({ ...formData, title: e.target.value })
                }
                placeholder="e.g., Logistics Route Optimization System"
                className="w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/60 px-4 py-2.5 text-sm focus:border-indigo-500 focus:outline-none"
              />
            </div>

            <div className="sm:col-span-4">
              <label className="block text-xs font-medium text-zinc-500 mb-1.5">
                Category *
              </label>
              <select
                value={formData.category}
                onChange={(e) =>
                  setFormData({ ...formData, category: e.target.value })
                }
                className="w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/60 px-3 py-2.5 text-sm focus:border-indigo-500 focus:outline-none"
              >
                {projectCategories.map((cat) => (
                  <option key={cat.id} value={cat.id}>
                    {cat.label}
                  </option>
                ))}
                {!projectCategories.some((c) => c.id === formData.category) &&
                  formData.category && (
                    <option value={formData.category}>{formData.category}</option>
                  )}
              </select>
            </div>

            <div className="sm:col-span-2">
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

          {/* Ringkasan Singkat */}
          <div>
            <label className="block text-xs font-medium text-zinc-500 mb-1.5">
              Short Summary (Shown on Card) *
            </label>
            <textarea
              rows={2}
              required
              value={formData.summary}
              onChange={(e) =>
                setFormData({ ...formData, summary: e.target.value })
              }
              placeholder="Brief description of the project's goal and key outcome..."
              className="w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/60 px-4 py-2.5 text-sm focus:border-indigo-500 focus:outline-none"
            />
          </div>

          {/* Studi Kasus: Problem & Solution */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-zinc-500 mb-1.5">
                Background / Problem (Optional)
              </label>
              <textarea
                rows={4}
                value={formData.problem}
                onChange={(e) =>
                  setFormData({ ...formData, problem: e.target.value })
                }
                placeholder="What problem does it solve?"
                className="w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/60 px-4 py-2.5 text-sm focus:border-indigo-500 focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-zinc-500 mb-1.5">
                Architecture / Solution Approach (Optional)
              </label>
              <textarea
                rows={4}
                value={formData.solution}
                onChange={(e) =>
                  setFormData({ ...formData, solution: e.target.value })
                }
                placeholder="How do the technical approach, algorithm, or system flow work?"
                className="w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/60 px-4 py-2.5 text-sm focus:border-indigo-500 focus:outline-none"
              />
            </div>
          </div>

          {/* Fitur Utama & Tech Stack */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-zinc-500 mb-1.5">
                Key Features / Achievements (1 line = 1 bullet)
              </label>
              <textarea
                rows={3}
                value={formData.featuresText}
                onChange={(e) =>
                  setFormData({ ...formData, featuresText: e.target.value })
                }
                placeholder={"Role-Based Authentication\nReal-time Chart Visualization\n94% Model Accuracy"}
                className="w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/60 px-4 py-2.5 text-sm focus:border-indigo-500 focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-zinc-500 mb-1.5">
                Tech Stack / Tools (comma-separated)
              </label>
              <textarea
                rows={3}
                value={formData.techStackText}
                onChange={(e) =>
                  setFormData({ ...formData, techStackText: e.target.value })
                }
                placeholder="React, Python, Streamlit, Firebase, Tailwind CSS"
                className="w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/60 px-4 py-2.5 text-sm focus:border-indigo-500 focus:outline-none"
              />
            </div>
          </div>

          {/* Galeri Screenshot */}
          <div className="space-y-3 rounded-2xl border border-zinc-200 dark:border-zinc-800 p-4">
            <label className="block text-xs font-medium text-zinc-500">
              Screenshots / Project Gallery (First image becomes thumbnail)
            </label>

            <div className="flex flex-col sm:flex-row gap-2">
              <label className="inline-flex items-center justify-center gap-2 rounded-xl bg-indigo-600/10 hover:bg-indigo-600/20 text-indigo-500 border border-indigo-500/30 px-4 py-2.5 text-xs font-medium cursor-pointer transition shrink-0">
                {uploading ? (
                  <Loader2 className="w-4 h-4 animate-spin" />
                ) : (
                  <Upload className="w-4 h-4" />
                )}
                <span>{uploading ? "Uploading..." : "Upload Images"}</span>
                <input
                  type="file"
                  multiple
                  accept="image/*"
                  onChange={handleFileUpload}
                  className="hidden"
                  disabled={uploading}
                />
              </label>

              <div className="flex-1 flex gap-2">
                <input
                  type="url"
                  value={imageUrlInput}
                  onChange={(e) => setImageUrlInput(e.target.value)}
                  placeholder="Or paste image URL..."
                  className="flex-1 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/60 px-3 py-2 text-xs focus:border-indigo-500 focus:outline-none"
                />
                <button
                  type="button"
                  onClick={handleAddImageUrl}
                  className="rounded-xl bg-zinc-200 dark:bg-zinc-800 px-3 py-2 text-xs font-medium hover:bg-zinc-300 dark:hover:bg-zinc-700 transition cursor-pointer"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>
            </div>

            {formData.images.length > 0 && (
              <div className="grid grid-cols-3 sm:grid-cols-4 gap-3 pt-2">
                {formData.images.map((imgUrl, idx) => (
                  <div
                    key={idx}
                    className="group relative aspect-video rounded-xl border border-zinc-200 dark:border-zinc-800 overflow-hidden bg-zinc-900"
                  >
                    <img
                      src={imgUrl}
                      alt={`Preview ${idx}`}
                      className="h-full w-full object-cover"
                    />
                    <button
                      type="button"
                      onClick={() => handleRemoveImage(idx)}
                      className="absolute top-1.5 right-1.5 p-1.5 rounded-lg bg-red-600 text-white opacity-90 hover:opacity-100 transition cursor-pointer"
                    >
                      <Trash2 className="w-3 h-3" />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Links */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-zinc-500 mb-1.5">
                Live Demo URL (Optional)
              </label>
              <input
                type="url"
                value={formData.liveUrl}
                onChange={(e) =>
                  setFormData({ ...formData, liveUrl: e.target.value })
                }
                placeholder="https://your-project.vercel.app"
                className="w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/60 px-4 py-2.5 text-sm focus:border-indigo-500 focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-zinc-500 mb-1.5">
                GitHub Repository URL (Optional)
              </label>
              <input
                type="url"
                value={formData.repoUrl}
                onChange={(e) =>
                  setFormData({ ...formData, repoUrl: e.target.value })
                }
                placeholder="https://github.com/username/repo"
                className="w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/60 px-4 py-2.5 text-sm focus:border-indigo-500 focus:outline-none"
              />
            </div>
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
              disabled={saving || uploading}
              className="flex items-center gap-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-medium px-6 py-2.5 text-sm transition disabled:opacity-50 cursor-pointer"
            >
              {saving ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : (
                <Save className="w-4 h-4" />
              )}
              <span>Save Project</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}