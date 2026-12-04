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
  MapPin,
  Copy,
} from "lucide-react";
import { usePortfolioData } from "../../context/DataContext";
import { useAuth } from "../../context/AuthContext";

export default function HeroBento({ onEditProfile }) {
  const { profile, projects, skills } = usePortfolioData();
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

  // Kumpulkan daftar teknologi dari skills (atau fallback dari techStack proyek)
  const techList =
    skills.length > 0
      ? skills.map((s) => s.name)
      : Array.from(new Set(projects.flatMap((p) => p.techStack || [])));

  const socialLinks = [
    {
      key: "linkedin",
      label: "LinkedIn",
      url: profile?.linkedin,
      icon: (
        <svg className="w-6 h-6 fill-[#0A66C2]" viewBox="0 0 24 24">
          <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
        </svg>
      ),
    },
    {
      key: "github",
      label: "GitHub",
      url: profile?.github,
      icon: (
        <svg className="w-6 h-6 fill-zinc-900 dark:fill-white" viewBox="0 0 24 24">
          <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
        </svg>
      ),
    },
    {
      key: "instagram",
      label: "Instagram",
      url: profile?.instagram,
      icon: (
        <svg className="w-6 h-6 fill-zinc-900 dark:fill-white" viewBox="0 0 24 24">
          <path d="M7.75 2h8.5A5.75 5.75 0 0122 7.75v8.5A5.75 5.75 0 0116.25 22h-8.5A5.75 5.75 0 012 16.25v-8.5A5.75 5.75 0 017.75 2zm0 2A3.75 3.75 0 004 7.75v8.5A3.75 3.75 0 007.75 20h8.5A3.75 3.75 0 0020 16.25v-8.5A3.75 3.75 0 0016.25 4h-8.5zM12 7a5 5 0 110 10 5 5 0 010-10zm0 2a3 3 0 100 6 3 3 0 000-6zm5.25-3.5a1.25 1.25 0 110 2.5 1.25 1.25 0 010-2.5z" />
        </svg>
      ),
    },
    {
      key: "youtube",
      label: "YouTube",
      url: profile?.youtube,
      icon: (
        <svg className="w-6 h-6 fill-[#FF0000]" viewBox="0 0 24 24">
          <path d="M23.498 6.186a3.016 3.016 0 00-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 00.502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 002.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 002.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
        </svg>
      ),
    },
    {
      key: "x",
      label: "X",
      url: profile?.x,
      icon: (
        <svg className="w-6 h-6 fill-zinc-900 dark:fill-white" viewBox="0 0 24 24">
          <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
        </svg>
      ),
    },
    {
      key: "facebook",
      label: "Facebook",
      url: profile?.facebook,
      icon: (
        <svg className="w-6 h-6 fill-zinc-900 dark:fill-white" viewBox="0 0 24 24">
          <path d="M22.675 0h-21.35C.597 0 0 .597 0 1.326v21.348C0 23.403.597 24 1.326 24H12.82v-9.294H9.692v-3.622h3.128V8.413c0-3.1 1.893-4.788 4.659-4.788 1.325 0 2.463.099 2.795.143v3.24l-1.918.001c-1.504 0-1.795.715-1.795 1.763v2.313h3.587l-.467 3.622h-3.12V24h6.116c.73 0 1.323-.597 1.323-1.326V1.326C24 .597 23.403 0 22.675 0z" />
        </svg>
      ),
    },
  ].filter((item) => Boolean(item.url));

  return (
    <section id="home" className="scroll-mt-28 space-y-4">
      {/* BARIS 1: BIO + FOTO RINGKAS + STRIP SOSIAL MEDIA */}
      <div className="grid grid-cols-1 md:grid-cols-[minmax(0,1fr)_295px_64px] lg:grid-cols-[minmax(0,1fr)_340px_68px] gap-4">
        {/* KARTU 1: BIO & HEADLINE UTAMA */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="relative flex flex-col justify-between rounded-3xl border border-zinc-200 dark:border-zinc-800 bg-white/70 dark:bg-zinc-900/50 backdrop-blur-md p-6 sm:p-8 shadow-sm"
        >
          {/* Tombol Edit Cepat untuk Admin */}
          {isAdmin && (
            <button
              onClick={onEditProfile}
              className="absolute top-5 right-5 flex items-center gap-1.5 rounded-xl bg-indigo-600/15 hover:bg-indigo-600 text-indigo-400 hover:text-white border border-indigo-500/30 px-3 py-1.5 text-xs font-medium transition cursor-pointer"
            >
              <Edit3 className="w-3.5 h-3.5" />
              <span>Edit Profile</span>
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
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-zinc-900 dark:text-white mb-2">
              {profile?.name || "Your Name"}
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

          {/* Tombol Aksi Utama */}
          <div className="flex flex-wrap items-center gap-3 mt-8 pt-6 border-t border-zinc-200/70 dark:border-zinc-800/70">
            <a
              href="#projects"
              className="flex-1 sm:flex-none inline-flex items-center justify-center gap-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-medium px-5 py-3 text-sm transition active:scale-95"
            >
              <span>View Projects</span>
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
                <span>Download CV</span>
              </a>
            )}
          </div>
        </motion.div>

        {/* KARTU 2: FOTO PROFIL / AVATAR (Ukuran Proporsional) */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.1 }}
          className="rounded-3xl border border-zinc-200 dark:border-zinc-800 bg-white/70 dark:bg-zinc-900/50 backdrop-blur-md p-3.5 sm:p-4 flex flex-col items-center justify-center overflow-hidden"
        >
          {profile?.avatarUrl ? (
            <img
              src={profile.avatarUrl}
              alt={profile.name}
              className="w-full h-72 md:h-full max-h-[380px] object-cover object-top rounded-2xl"
            />
          ) : (
            <div className="w-full h-72 md:h-full min-h-[260px] rounded-2xl bg-gradient-to-br from-indigo-600/20 via-zinc-800/40 to-emerald-500/20 border border-zinc-200/50 dark:border-zinc-700/50 flex flex-col items-center justify-center text-center p-6">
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
                Profile photo not set
              </span>
            </div>
          )}
        </motion.div>

        {/* KARTU 3: STRIP IKON SOSIAL MEDIA (Vertikal di Desktop, Horizontal di Mobile) */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.12 }}
          className="rounded-3xl border border-zinc-200 dark:border-zinc-800 bg-white/70 dark:bg-zinc-900/50 backdrop-blur-md p-2.5 flex flex-row md:flex-col items-center justify-center gap-7"
        >
          {socialLinks.map((item) => (
            <a
              key={item.key}
              href={item.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={item.label}
              title={item.label}
              className="flex items-center justify-center w-9 h-9 rounded-xl hover:bg-zinc-100 dark:hover:bg-zinc-800/80 transition hover:scale-110 active:scale-95"
            >
              {item.icon}
            </a>
          ))}
        </motion.div>
      </div>

      {/* BARIS 2: STATISTIK PROYEK & TECH STACK + LOKASI & EMAIL */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
        {/* KARTU 4: RINGKASAN FOKUS & TECH STACK (7 Kolom di Desktop) */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.15 }}
          className="md:col-span-7 rounded-3xl border border-zinc-200 dark:border-zinc-800 bg-white/70 dark:bg-zinc-900/50 backdrop-blur-md p-4 sm:p-5 shadow-sm flex flex-col justify-center"
        >
          <div className="grid grid-cols-1 sm:grid-cols-12 gap-3 items-stretch">
            {/* 3 Kartu Statistik Kategori Proyek */}
            <div className="sm:col-span-6 grid grid-cols-3 gap-2.5">
              {[
                {
                  label: "App Dev",
                  count: appCount,
                  icon: Code2,
                  iconClass: "text-indigo-500",
                  badgeClass: "bg-indigo-500/10 border-indigo-500/20",
                  hoverClass: "hover:border-indigo-500/40",
                },
                {
                  label: "Data",
                  count: dataCount,
                  icon: Database,
                  iconClass: "text-emerald-500",
                  badgeClass: "bg-emerald-500/10 border-emerald-500/20",
                  hoverClass: "hover:border-emerald-500/40",
                },
                {
                  label: "Others",
                  count: elseCount,
                  icon: Layers,
                  iconClass: "text-amber-500",
                  badgeClass: "bg-amber-500/10 border-amber-500/20",
                  hoverClass: "hover:border-amber-500/40",
                },
              ].map((stat) => {
                const Icon = stat.icon;
                return (
                  <div
                    key={stat.label}
                    className={`group rounded-2xl border border-zinc-200/80 dark:border-zinc-800/90 bg-zinc-50/90 dark:bg-zinc-950/70 ${stat.hoverClass} p-3.5 flex flex-col justify-between transition-colors`}
                  >
                    <div
                      className={`w-8 h-8 rounded-xl border ${stat.badgeClass} flex items-center justify-center mb-3 group-hover:scale-105 transition-transform`}
                    >
                      <Icon className={`w-4 h-4 ${stat.iconClass}`} />
                    </div>
                    <div>
                      <div className="text-2xl font-bold font-mono tracking-tight text-zinc-900 dark:text-white leading-none">
                        {stat.count}
                      </div>
                      <div className="text-[11px] font-medium text-zinc-500 dark:text-zinc-400 mt-1.5 truncate">
                        {stat.label}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Daftar Tech Stack / Skills */}
            <div className="sm:col-span-6 rounded-2xl border border-zinc-200/80 dark:border-zinc-800/90 bg-zinc-50/90 dark:bg-zinc-950/70 p-3.5 flex flex-wrap items-center content-center gap-1.5">
              {techList.length > 0 ? (
                <>
                  {techList.slice(0, 10).map((tech, idx) => {
                    const dotColors = [
                      "bg-indigo-500",
                      "bg-emerald-500",
                      "bg-amber-500",
                      "bg-sky-500",
                    ];
                    return (
                      <span
                        key={`${tech}-${idx}`}
                        className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-200/80 dark:border-zinc-800 bg-white dark:bg-zinc-900/90 hover:border-indigo-500/40 px-2.5 py-1 text-[11px] font-mono text-zinc-700 dark:text-zinc-200 transition-colors"
                      >
                        <span
                          className={`w-1.5 h-1.5 rounded-full ${dotColors[idx % dotColors.length]} shrink-0`}
                        />
                        <span>{tech}</span>
                      </span>
                    );
                  })}
                  {techList.length > 10 && (
                    <span className="inline-flex items-center rounded-lg border border-zinc-200/80 dark:border-zinc-800 bg-zinc-100 dark:bg-zinc-900 px-2 py-1 text-[11px] font-mono text-zinc-500 dark:text-zinc-400">
                      +{techList.length - 10}
                    </span>
                  )}
                </>
              ) : (
                <span className="text-xs font-mono text-zinc-400">
                  No tech stack added yet
                </span>
              )}
            </div>
          </div>
        </motion.div>

        {/* KARTU 5: LOKASI & QUICK COPY EMAIL (5 Kolom di Desktop) */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.2 }}
          className="md:col-span-5 rounded-3xl border border-zinc-200 dark:border-zinc-800 bg-white/70 dark:bg-zinc-900/50 backdrop-blur-md p-4 sm:p-5 shadow-sm flex flex-col justify-center"
        >
          <div className="space-y-2.5">
            {/* Baris Lokasi */}
            <div className="w-full flex items-center gap-3 rounded-2xl border border-zinc-200/80 dark:border-zinc-800/90 bg-zinc-50/90 dark:bg-zinc-950/70 px-3.5 py-2.5">
              <div className="w-9 h-9 rounded-xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center shrink-0">
                <MapPin className="w-4 h-4 text-indigo-500" />
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-[10px] font-mono uppercase tracking-wider text-zinc-400">
                  Based in
                </p>
                <p className="text-xs sm:text-sm font-medium text-zinc-800 dark:text-zinc-200 truncate">
                  {profile?.address || "Subang, West Java, Indonesia"}
                </p>
              </div>
            </div>

            {/* Baris Quick Copy Email */}
            <button
              onClick={handleCopyEmail}
              className="group w-full flex items-center justify-between gap-3 rounded-2xl border border-zinc-200/80 dark:border-zinc-800/90 bg-zinc-50/90 dark:bg-zinc-950/70 hover:border-indigo-500/50 hover:bg-indigo-500/[0.03] dark:hover:bg-indigo-500/[0.06] px-3.5 py-2.5 text-left transition active:scale-[0.99] cursor-pointer"
            >
              <div className="flex items-center gap-3 min-w-0">
                <div
                  className={`w-9 h-9 rounded-xl border flex items-center justify-center shrink-0 transition-colors ${
                    copied
                      ? "bg-emerald-500/15 border-emerald-500/30 text-emerald-500"
                      : "bg-zinc-100 dark:bg-zinc-900 border-zinc-200/80 dark:border-zinc-800 text-indigo-500 group-hover:border-indigo-500/30"
                  }`}
                >
                  {copied ? <Check className="w-4 h-4" /> : <Mail className="w-4 h-4" />}
                </div>
                <div className="min-w-0">
                  <p className="text-[10px] font-mono uppercase tracking-wider text-zinc-400">
                    Direct Email
                  </p>
                  <p className="text-xs sm:text-sm font-mono text-zinc-800 dark:text-zinc-200 truncate">
                    {profile?.email || "your@email.com"}
                  </p>
                </div>
              </div>

              <span
                className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1 text-[11px] font-mono font-medium shrink-0 transition-colors ${
                  copied
                    ? "bg-emerald-500/15 text-emerald-500 border border-emerald-500/30"
                    : "bg-zinc-200/70 dark:bg-zinc-800/90 text-zinc-600 dark:text-zinc-300 group-hover:bg-indigo-600 group-hover:text-white"
                }`}
              >
                {copied ? (
                  <>
                    <Check className="w-3 h-3" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3 h-3" />
                    <span>Copy</span>
                  </>
                )}
              </span>
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}