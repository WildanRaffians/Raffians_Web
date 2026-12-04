import { useState, useEffect } from "react";
import { X, Upload, Loader2, Save } from "lucide-react";
import { usePortfolioData } from "../../context/DataContext";
import { updateProfileData } from "../../services/firestoreService";
import { uploadImageToCloudinary } from "../../services/cloudinaryService";

export default function ProfileFormModal({ isOpen, onClose }) {
  const { profile, refreshData } = usePortfolioData();
  const [formData, setFormData] = useState({
    name: "",
    rolesText: "",
    bio: "",
    statusText: "",
    isAvailable: true,
    avatarUrl: "",
    cvUrl: "",
    address: "",
    github: "",
    linkedin: "",
    instagram: "",
    youtube: "",
    x: "",
    facebook: "",
    email: "",
  });
  const [uploading, setUploading] = useState(false);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (profile && isOpen) {
      setFormData({
        name: profile.name || "",
        rolesText: (profile.roles || []).join(", "),
        bio: profile.bio || "",
        statusText: profile.statusText || "Open to Work & Collaboration",
        isAvailable: profile.isAvailable ?? true,
        avatarUrl: profile.avatarUrl || "",
        cvUrl: profile.cvUrl || "",
        address: profile.address || "",
        github: profile.github || "",
        linkedin: profile.linkedin || "",
        instagram: profile.instagram || "",
        youtube: profile.youtube || "",
        x: profile.x || "",
        facebook: profile.facebook || "",
        email: profile.email || "",
      });
    }
  }, [profile, isOpen]);

  if (!isOpen) return null;

  const handleImageUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    try {
      const url = await uploadImageToCloudinary(file);
      setFormData((prev) => ({ ...prev, avatarUrl: url }));
    } catch (error) {
      alert(error.message || "Failed to upload photo.");
    } finally {
      setUploading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      const rolesArray = formData.rolesText
        .split(",")
        .map((r) => r.trim())
        .filter(Boolean);

      await updateProfileData({
        name: formData.name,
        roles: rolesArray,
        bio: formData.bio,
        statusText: formData.statusText,
        isAvailable: formData.isAvailable,
        avatarUrl: formData.avatarUrl,
        cvUrl: formData.cvUrl,
        address: formData.address,
        github: formData.github,
        linkedin: formData.linkedin,
        instagram: formData.instagram,
        youtube: formData.youtube,
        x: formData.x,
        facebook: formData.facebook,
        email: formData.email,
      });

      await refreshData();
      onClose();
    } catch (error) {
      alert("Failed to save profile: " + error.message);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/75 backdrop-blur-sm sm:p-4">
      <div className="w-full h-[92vh] sm:h-auto sm:max-h-[90vh] sm:max-w-2xl flex flex-col rounded-t-3xl sm:rounded-3xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 shadow-2xl overflow-hidden">
        {/* Header Modal */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-zinc-200 dark:border-zinc-800 shrink-0">
          <h3 className="font-semibold text-lg">Edit Main Profile</h3>
          <button
            onClick={onClose}
            className="p-2 rounded-xl text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-900 transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body Scrollable */}
        <form onSubmit={handleSubmit} className="flex-1 overflow-y-auto p-6 space-y-5">
          {/* Foto Profil */}
          <div className="flex items-center gap-4">
            <div className="h-20 w-20 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-100 dark:bg-zinc-900 overflow-hidden shrink-0 flex items-center justify-center">
              {formData.avatarUrl ? (
                <img
                  src={formData.avatarUrl}
                  alt="Preview"
                  className="h-full w-full object-cover"
                />
              ) : (
                <span className="text-xs text-zinc-400">No Photo</span>
              )}
            </div>
            <div className="flex-1 space-y-2">
              <label className="inline-flex items-center gap-2 rounded-xl bg-zinc-100 dark:bg-zinc-900 hover:bg-zinc-200 dark:hover:bg-zinc-800 px-4 py-2.5 text-xs font-medium cursor-pointer transition">
                {uploading ? (
                  <Loader2 className="w-4 h-4 animate-spin text-indigo-500" />
                ) : (
                  <Upload className="w-4 h-4 text-indigo-500" />
                )}
                <span>{uploading ? "Uploading..." : "Upload Photo (Cloudinary)"}</span>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleImageUpload}
                  className="hidden"
                  disabled={uploading}
                />
              </label>
              <input
                type="url"
                placeholder="Or paste photo URL directly..."
                value={formData.avatarUrl}
                onChange={(e) =>
                  setFormData({ ...formData, avatarUrl: e.target.value })
                }
                className="w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/60 px-3 py-2 text-xs focus:border-indigo-500 focus:outline-none"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-zinc-500 mb-1.5">
                Full Name
              </label>
              <input
                type="text"
                required
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/60 px-4 py-2.5 text-sm focus:border-indigo-500 focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-zinc-500 mb-1.5">
                Availability Status
              </label>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={formData.statusText}
                  onChange={(e) =>
                    setFormData({ ...formData, statusText: e.target.value })
                  }
                  className="flex-1 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/60 px-3 py-2.5 text-sm focus:border-indigo-500 focus:outline-none"
                />
                <button
                  type="button"
                  onClick={() =>
                    setFormData({ ...formData, isAvailable: !formData.isAvailable })
                  }
                  className={`px-3 rounded-xl text-xs font-mono border transition cursor-pointer ${
                    formData.isAvailable
                      ? "border-emerald-500/40 bg-emerald-500/10 text-emerald-500"
                      : "border-amber-500/40 bg-amber-500/10 text-amber-500"
                  }`}
                >
                  {formData.isAvailable ? "Green" : "Yellow"}
                </button>
              </div>
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium text-zinc-500 mb-1.5">
              Roles / Core Expertise (comma-separated for rotating animation)
            </label>
            <input
              type="text"
              value={formData.rolesText}
              onChange={(e) =>
                setFormData({ ...formData, rolesText: e.target.value })
              }
              placeholder="Full Stack Developer, Data Analyst, IoT Builder"
              className="w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/60 px-4 py-2.5 text-sm focus:border-indigo-500 focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-zinc-500 mb-1.5">
              Short Bio
            </label>
            <textarea
              rows={3}
              required
              value={formData.bio}
              onChange={(e) => setFormData({ ...formData, bio: e.target.value })}
              className="w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/60 px-4 py-2.5 text-sm focus:border-indigo-500 focus:outline-none"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-zinc-500 mb-1.5">
                CV Link (Google Drive / PDF)
              </label>
              <input
                type="url"
                value={formData.cvUrl}
                onChange={(e) => setFormData({ ...formData, cvUrl: e.target.value })}
                placeholder="https://drive.google.com/..."
                className="w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/60 px-4 py-2.5 text-sm focus:border-indigo-500 focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-zinc-500 mb-1.5">
                Contact Email
              </label>
              <input
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/60 px-4 py-2.5 text-sm focus:border-indigo-500 focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-zinc-500 mb-1.5">
                Address / Location
              </label>
              <input
                type="text"
                value={formData.address}
                onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                placeholder="Subang, West Java, Indonesia"
                className="w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/60 px-4 py-2.5 text-sm focus:border-indigo-500 focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-zinc-500 mb-1.5">
                LinkedIn URL
              </label>
              <input
                type="url"
                value={formData.linkedin}
                onChange={(e) =>
                  setFormData({ ...formData, linkedin: e.target.value })
                }
                className="w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/60 px-4 py-2.5 text-sm focus:border-indigo-500 focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-zinc-500 mb-1.5">
                GitHub URL
              </label>
              <input
                type="url"
                value={formData.github}
                onChange={(e) => setFormData({ ...formData, github: e.target.value })}
                className="w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/60 px-4 py-2.5 text-sm focus:border-indigo-500 focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-zinc-500 mb-1.5">
                Instagram URL
              </label>
              <input
                type="url"
                value={formData.instagram}
                onChange={(e) =>
                  setFormData({ ...formData, instagram: e.target.value })
                }
                placeholder="https://instagram.com/username"
                className="w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/60 px-4 py-2.5 text-sm focus:border-indigo-500 focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-zinc-500 mb-1.5">
                YouTube URL
              </label>
              <input
                type="url"
                value={formData.youtube}
                onChange={(e) =>
                  setFormData({ ...formData, youtube: e.target.value })
                }
                placeholder="https://youtube.com/@channel"
                className="w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/60 px-4 py-2.5 text-sm focus:border-indigo-500 focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-zinc-500 mb-1.5">
                X / Twitter URL
              </label>
              <input
                type="url"
                value={formData.x}
                onChange={(e) => setFormData({ ...formData, x: e.target.value })}
                placeholder="https://x.com/username"
                className="w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/60 px-4 py-2.5 text-sm focus:border-indigo-500 focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-zinc-500 mb-1.5">
                Facebook URL
              </label>
              <input
                type="url"
                value={formData.facebook}
                onChange={(e) =>
                  setFormData({ ...formData, facebook: e.target.value })
                }
                placeholder="https://facebook.com/username"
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
              <span>Save Changes</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}