import { useState, useEffect } from "react";
import {
  Home,
  GraduationCap,
  FolderGit2,
  Briefcase,
  Cpu,
  Award,
  Sun,
  Moon,
} from "lucide-react";
import { useAuth } from "../../context/AuthContext";
import { usePortfolioData } from "../../context/DataContext";

export default function Navbar({ onOpenLogin }) {
  const { isAdmin } = useAuth();
  const { profile } = usePortfolioData();
  const [darkMode, setDarkMode] = useState(true);
  const [tapCount, setTapCount] = useState(0);

  // Set default ke Dark Mode saat pertama dimuat & sinkronkan favicon
  useEffect(() => {
    const root = document.documentElement;
    if (darkMode) {
      root.classList.add("dark");
    } else {
      root.classList.remove("dark");
    }

    const logoHref = darkMode ? "/logo.png" : "/logo-light.png";
    document
      .querySelectorAll("link[rel='icon'], link[rel='apple-touch-icon']")
      .forEach((link) => link.setAttribute("href", logoHref));
  }, [darkMode]);

  // Shortcut keyboard Ctrl + Shift + L untuk buka Login Modal
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.ctrlKey && e.shiftKey && e.key.toLowerCase() === "l") {
        e.preventDefault();
        if (!isAdmin) onOpenLogin();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isAdmin, onOpenLogin]);

  // Trigger rahasia: klik logo 5 kali dalam 2 detik (ramah mobile & desktop)
  const handleSecretLogoTap = () => {
    if (isAdmin) return;
    const nextCount = tapCount + 1;
    setTapCount(nextCount);
    if (nextCount >= 5) {
      setTapCount(0);
      onOpenLogin();
    }
    setTimeout(() => setTapCount(0), 2000);
  };

  const navItems = [
    { label: "Home", mobileLabel: "Home", href: "#home", icon: Home },
    { label: "Education", mobileLabel: "Edu", href: "#education", icon: GraduationCap },
    { label: "Experience", mobileLabel: "Exp", href: "#experience", icon: Briefcase },
    { label: "Projects", mobileLabel: "Projects", href: "#projects", icon: FolderGit2 },
    { label: "Skills", mobileLabel: "Skills", href: "#skills", icon: Cpu },
    { label: "Certifications", mobileLabel: "Certs", href: "#certifications", icon: Award },
  ];

  return (
    <>
      {/* TOP NAVBAR (Desktop penuh, Mobile hanya header ringkas) */}
      <header className="fixed top-4 inset-x-0 z-40 max-w-7xl mx-auto px-4 sm:px-8 lg:px-12 pointer-events-none">
        <div className="w-full flex items-center justify-between rounded-full border border-zinc-200/80 dark:border-zinc-800/80 bg-white/75 dark:bg-zinc-950/75 backdrop-blur-md px-4 sm:px-6 py-2.5 shadow-lg pointer-events-auto">
          {/* Logo / Trigger Rahasia & Badge Admin */}
          <button
            onClick={handleSecretLogoTap}
            className="flex items-center gap-2.5 font-mono font-bold text-sm tracking-tight select-none cursor-pointer"
            title="Raffians"
          >
            <img
              src={darkMode ? "/logo.png" : "/logo-light.png"}
              alt={profile?.name || "Raffians Logo"}
              className="h-8 w-8 rounded-full object-cover shrink-0 border border-zinc-200/80 dark:border-zinc-700/80"
            />
            {isAdmin && (
              <span className="inline-flex items-center rounded-full bg-emerald-500/10 border border-emerald-500/40 px-2.5 py-0.5 text-[11px] font-mono font-medium text-emerald-500">
                Admin
              </span>
            )}
            <span className="sm:inline text-zinc-800 dark:text-zinc-200">
              Raffians
            </span>
          </button>

          {/* Menu Desktop & Toggle Tema di Sisi Kanan */}
          <div className="flex items-center gap-2">
            <nav className="hidden md:flex items-center gap-1">
              {navItems.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className="px-4 py-1.5 rounded-full text-sm font-medium text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white hover:bg-zinc-100 dark:hover:bg-zinc-900 transition"
                >
                  {item.label}
                </a>
              ))}
            </nav>

            <button
              onClick={() => setDarkMode(!darkMode)}
              aria-label="Toggle Theme"
              className="p-2 rounded-full text-zinc-600 dark:text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-900 transition cursor-pointer"
            >
              {darkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>
          </div>
        </div>
      </header>

      {/* BOTTOM FLOATING DOCK (Khusus Layar Mobile < 800px) */}
      <nav className="md:hidden fixed bottom-4 inset-x-3 z-40">
        <div className="mx-auto max-w-md flex items-center justify-around rounded-2xl border border-zinc-200/80 dark:border-zinc-800/80 bg-white/85 dark:bg-zinc-950/85 backdrop-blur-lg p-1.5 shadow-2xl">
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <a
                key={item.href}
                href={item.href}
                className="flex-1 flex flex-col items-center justify-center min-w-[44px] min-h-[44px] rounded-xl text-zinc-500 dark:text-zinc-400 hover:text-indigo-500 dark:hover:text-indigo-400 active:scale-95 transition"
              >
                <Icon className="w-4 h-4 mb-0.5" />
                <span className="text-[10px] font-medium">{item.mobileLabel}</span>
              </a>
            );
          })}
        </div>
      </nav>
    </>
  );
}