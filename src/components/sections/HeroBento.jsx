import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowDownRight,
  FileText,
  Mail,
  Check,
  Edit3,
  Code2,
  Database,
  Layers,
} from "lucide-react";
import { usePortfolioData } from "../../context/DataContext";
import { useAuth } from "../../context/AuthContext";

export default function HeroBento({ onEditProfile }) {
  const { profile, projects } = usePortfolioData();
  const { isAdmin } = useAuth();
  const [roleIndex, setRoleIndex] = useState(0);
  const [copied, setCopied] = useState(false);

  const roles =
    profile?.roles && profile.roles.length > 0
      ? profile.roles
      : ["Application Developer", "Data Enthusiast"];

  // Animasi rotasi role setiap 3 detik
  useEffect(() => {
    const interval = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % roles.length);
    }, 3000);
    return () => clearInterval(interval);
  }, [roles.length]);

  const handleCopyEmail = () => {
    if (!profile?.email) return;
    navigator.clipboard.writeText(profile.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  // Hitung statistik proyek per kategori secara otomatis
  const appCount = projects.filter((p) => p.category === "app-dev").length;
  const dataCount = projects.filter((p) => p.category === "data").length;
  const elseCount = projects.filter((p) => p.category === "else").length;

  return (
    <section id="home" className="scroll-mt-28">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
        {/* KARTU 1: BIO & HEADLINE UTAMA (8 Kolom di Desktop) */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="md:col-span-8 relative flex flex-col justify-between rounded-3xl border border-zinc-200 dark:border-zinc-800 bg-white/70 dark:bg-zinc-900/50 backdrop-blur-md p-6 sm:p-8 shadow-sm"
        >
          {/* Tombol Edit Cepat untuk Admin */}
          {isAdmin && (
            <button
              onClick={onEditProfile}
              className="absolute top-5 right-5 flex items-center gap-1.5 rounded-xl bg-indigo-600/15 hover:bg-indigo-600 text-indigo-400 hover:text-white border border-indigo-500/30 px-3 py-1.5 text-xs font-medium transition cursor-pointer"
            >
              <Edit3 className="w-3.5 h-3.5" />
              <span>Edit Profil</span>
            </button>
          )}

          <div>
            {/* Status Badge */}
            <div className="inline-flex items-center gap-2 rounded-full border border-zinc-200 dark:border-zinc-800 bg-zinc-100/80 dark:bg-zinc-950/80 px-3 py-1 text-xs font-mono text-zinc-600 dark:text-zinc-300 mb-6">
              <span className="relative flex h-2 w-2">
                <span
                  className={`animate-ping absolute inline-flex h-full w-full rounded-full opacity-75 ${
                    profile?.isAvailable ? "bg-emerald-400" : "bg-amber-400"
                  }`}
                />
                <span
                  className={`relative inline-flex rounded-full h-2 w-2 ${
                    profile?.isAvailable ? "bg-emerald-500" : "bg-amber-500"
                  }`}
                />
              </span>
              <span>{profile?.statusText || "Open to Work"}</span>
            </div>

            {/* Nama & Role Dinamis */}
            <h1 className="text-3xl sm:text-5xl font-bold tracking-tight text-zinc-900 dark:text-white mb-2">
              {profile?.name || "Nama Anda"}
            </h1>

            <div className="h-8 sm:h-9 overflow-hidden mb-4">
              <AnimatePresence mode="wait">
                <motion.p
                  key={roleIndex}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.25 }}
                  className="text-lg sm:text-xl font-mono font-medium text-indigo-600 dark:text-indigo-400"
                >
                  {roles[roleIndex]}
                </motion.p>
              </AnimatePresence>
            </div>

            <p className="text-sm sm:text-base text-zinc-600 dark:text-zinc-400 leading-relaxed max-w-2xl">
              {profile?.bio}
            </p>
          </div>

          {/* Tombol Aksi Utama (Ramah Sentuh di Mobile) */}
          <div className="flex flex-wrap items-center gap-3 mt-8 pt-6 border-t border-zinc-200/70 dark:border-zinc-800/70">
            <a
              href="#projects"
              className="flex-1 sm:flex-none inline-flex items-center justify-center gap-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-medium px-5 py-3 text-sm transition active:scale-95"
            >
              <span>Lihat Proyek</span>
              <ArrowDownRight className="w-4 h-4" />
            </a>

            {profile?.cvUrl && (
              <a
                href={profile.cvUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 sm:flex-none inline-flex items-center justify-center gap-2 rounded-xl border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800/60 hover:bg-zinc-100 dark:hover:bg-zinc-800 text-zinc-800 dark:text-zinc-200 font-medium px-5 py-3 text-sm transition active:scale-95"
              >
                <FileText className="w-4 h-4 text-indigo-500" />
                <span>Unduh CV</span>
              </a>
            )}
          </div>
        </motion.div>

        {/* KARTU 2: FOTO PROFIL / AVATAR (4 Kolom di Desktop) */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.1 }}
          className="md:col-span-4 rounded-3xl border border-zinc-200 dark:border-zinc-800 bg-white/70 dark:bg-zinc-900/50 backdrop-blur-md p-4 flex flex-col items-center justify-center overflow-hidden min-h-[260px]"
        >
          {profile?.avatarUrl ? (
            <img
              src={profile.avatarUrl}
              alt={profile.name}
              className="w-full h-64 md:h-full object-cover rounded-2xl"
            />
          ) : (
            <div className="w-full h-64 md:h-full rounded-2xl bg-gradient-to-br from-indigo-600/20 via-zinc-800/40 to-emerald-500/20 border border-zinc-200/50 dark:border-zinc-700/50 flex flex-col items-center justify-center text-center p-6">
              <span className="text-4xl font-mono font-bold text-indigo-500 mb-2">
                {profile?.name
                  ? profile.name
                      .split(" ")
                      .map((n) => n[0])
                      .join("")
                      .slice(0, 2)
                      .toUpperCase()
                  : "DEV"}
              </span>
              <span className="text-xs text-zinc-500 dark:text-zinc-400">
                Foto profil belum diatur
              </span>
            </div>
          )}
        </motion.div>

        {/* KARTU 3: RINGKASAN FOKUS & KATEGORI PROYEK (7 Kolom di Desktop) */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.15 }}
          className="md:col-span-7 rounded-3xl border border-zinc-200 dark:border-zinc-800 bg-white/70 dark:bg-zinc-900/50 backdrop-blur-md p-6"
        >
          <p className="text-xs font-mono uppercase tracking-wider text-zinc-500 dark:text-zinc-400 mb-4">
            Fokus & Eksplorasi Proyek
          </p>
          <div className="grid grid-cols-3 gap-3">
            <div className="rounded-2xl border border-zinc-200/70 dark:border-zinc-800 bg-zinc-50/80 dark:bg-zinc-950/60 p-3.5">
              <Code2 className="w-5 h-5 text-indigo-500 mb-2" />
              <div className="text-2xl font-bold font-mono">{appCount}</div>
              <div className="text-xs text-zinc-500 dark:text-zinc-400 mt-0.5">
                App Dev
              </div>
            </div>

            <div className="rounded-2xl border border-zinc-200/70 dark:border-zinc-800 bg-zinc-50/80 dark:bg-zinc-950/60 p-3.5">
              <Database className="w-5 h-5 text-emerald-500 mb-2" />
              <div className="text-2xl font-bold font-mono">{dataCount}</div>
              <div className="text-xs text-zinc-500 dark:text-zinc-400 mt-0.5">
                Data Related
              </div>
            </div>

            <div className="rounded-2xl border border-zinc-200/70 dark:border-zinc-800 bg-zinc-50/80 dark:bg-zinc-950/60 p-3.5">
              <Layers className="w-5 h-5 text-amber-500 mb-2" />
              <div className="text-2xl font-bold font-mono">{elseCount}</div>
              <div className="text-xs text-zinc-500 dark:text-zinc-400 mt-0.5">
                Else / R&D
              </div>
            </div>
          </div>
        </motion.div>

        {/* KARTU 4: TAUTAN SOSIAL & QUICK COPY EMAIL (5 Kolom di Desktop) */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.2 }}
          className="md:col-span-5 rounded-3xl border border-zinc-200 dark:border-zinc-800 bg-white/70 dark:bg-zinc-900/50 backdrop-blur-md p-6 flex flex-col justify-between"
        >
          <p className="text-xs font-mono uppercase tracking-wider text-zinc-500 dark:text-zinc-400 mb-4">
            Terhubung
          </p>

          <div className="flex items-center gap-2.5">
            {profile?.github && (
              <a
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="flex-1 flex items-center justify-center gap-2 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-950/60 hover:border-indigo-500/50 py-3.5 text-sm font-medium transition active:scale-95"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
                </svg>
                <span>GitHub</span>
              </a>
            )}

            {profile?.linkedin && (
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="flex-1 flex items-center justify-center gap-2 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-950/60 hover:border-indigo-500/50 py-3.5 text-sm font-medium transition active:scale-95"
              >
                <svg className="w-4 h-4 fill-sky-500" viewBox="0 0 24 24">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                </svg>
                <span>LinkedIn</span>
              </a>
            )}
          </div>

          <button
            onClick={handleCopyEmail}
            className="mt-2.5 w-full flex items-center justify-between rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-950/60 hover:border-emerald-500/50 px-4 py-3 text-xs font-mono text-zinc-600 dark:text-zinc-300 transition active:scale-98 cursor-pointer"
          >
            <span className="truncate">{profile?.email || "email@anda.com"}</span>
            <span className="flex items-center gap-1 text-indigo-500 shrink-0 ml-2">
              {copied ? (
                <>
                  <Check className="w-3.5 h-3.5 text-emerald-500" />
                  <span className="text-emerald-500">Copied</span>
                </>
              ) : (
                <>
                  <Mail className="w-3.5 h-3.5" />
                  <span>Copy</span>
                </>
              )}
            </span>
          </button>
        </motion.div>
      </div>
    </section>
  );
}