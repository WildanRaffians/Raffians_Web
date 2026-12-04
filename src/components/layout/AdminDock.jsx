import {
  UserCog,
  GraduationCap,
  FolderPlus,
  Briefcase,
  Cpu,
  Award,
  LogOut,
} from "lucide-react";
import { useAuth } from "../../context/AuthContext";

export default function AdminDock({
  onEditProfile,
  onAddEducation,
  onAddExperience,
  onAddProject,
  onAddSkill,
  onAddCertification,
}) {
  const { isAdmin, logout } = useAuth();

  if (!isAdmin) return null;

  const actions = [
    { label: "Profile", icon: UserCog, onClick: onEditProfile },
    { label: "+ Education", icon: GraduationCap, onClick: onAddEducation },
    { label: "+ Experience", icon: Briefcase, onClick: onAddExperience },
    { label: "+ Project", icon: FolderPlus, onClick: onAddProject },
    { label: "+ Skill", icon: Cpu, onClick: onAddSkill },
    { label: "+ Certification", icon: Award, onClick: onAddCertification },
  ];

  return (
    <div className="fixed bottom-22 md:bottom-6 inset-x-4 z-40 flex justify-center pointer-events-none">
      <div className="flex items-center gap-1.5 rounded-2xl border border-indigo-500/30 bg-zinc-900/95 text-white backdrop-blur-xl px-3 py-2 shadow-2xl pointer-events-auto overflow-x-auto no-scrollbar max-w-full">
        {actions.map((act) => {
          const Icon = act.icon;
          return (
            <button
              key={act.label}
              onClick={act.onClick}
              className="flex items-center gap-1.5 whitespace-nowrap rounded-xl px-3 py-2 text-xs font-medium bg-zinc-800/80 hover:bg-indigo-600 transition active:scale-95 cursor-pointer"
            >
              <Icon className="w-3.5 h-3.5 text-indigo-400 group-hover:text-white" />
              <span>{act.label}</span>
            </button>
          );
        })}

        <div className="h-5 w-[1px] bg-zinc-700 mx-1 shrink-0" />

        <button
          onClick={logout}
          title="Exit Admin Mode"
          className="flex items-center gap-1.5 whitespace-nowrap rounded-xl px-3 py-2 text-xs font-medium text-red-400 hover:bg-red-500/20 transition active:scale-95 cursor-pointer"
        >
          <LogOut className="w-3.5 h-3.5" />
          <span className="hidden sm:inline">Logout</span>
        </button>
      </div>
    </div>
  );
}