import { useState } from "react";
import { AuthProvider } from "./context/AuthContext";
import { DataProvider, usePortfolioData } from "./context/DataContext";
import Navbar from "./components/layout/Navbar";
import AdminDock from "./components/layout/AdminDock";
import HeroBento from "./components/sections/HeroBento";
import Projects from "./components/sections/Projects";
import Experience from "./components/sections/Experience";
import Skills from "./components/sections/Skills";
import LoginModal from "./components/modals/LoginModal";
import ProfileFormModal from "./components/modals/ProfileFormModal";
import ProjectDetailModal from "./components/modals/ProjectDetailModal";
import ProjectFormModal from "./components/modals/ProjectFormModal";
import ExperienceFormModal from "./components/modals/ExperienceFormModal";
import SkillFormModal from "./components/modals/SkillFormModal";

function PortfolioContent() {
  const { profile } = usePortfolioData();
  const [isLoginOpen, setIsLoginOpen] = useState(false);
  const [isProfileEditOpen, setIsProfileEditOpen] = useState(false);

  // State Proyek
  const [selectedProject, setSelectedProject] = useState(null);
  const [isProjectFormOpen, setIsProjectFormOpen] = useState(false);
  const [editingProject, setEditingProject] = useState(null);

  // State Pengalaman
  const [isExpFormOpen, setIsExpFormOpen] = useState(false);
  const [editingExp, setEditingExp] = useState(null);

  // State Skill
  const [isSkillFormOpen, setIsSkillFormOpen] = useState(false);
  const [editingSkill, setEditingSkill] = useState(null);

  return (
    <div className="min-h-screen pb-36 md:pb-24">
      <Navbar onOpenLogin={() => setIsLoginOpen(true)} />

      <main className="max-w-5xl mx-auto px-4 pt-24 sm:pt-28 space-y-24">
        <HeroBento onEditProfile={() => setIsProfileEditOpen(true)} />

        <Projects
          onSelectProject={(project) => setSelectedProject(project)}
          onAddProject={() => {
            setEditingProject(null);
            setIsProjectFormOpen(true);
          }}
          onEditProject={(project) => {
            setEditingProject(project);
            setIsProjectFormOpen(true);
          }}
        />

        <Experience
          onAddExperience={() => {
            setEditingExp(null);
            setIsExpFormOpen(true);
          }}
          onEditExperience={(exp) => {
            setEditingExp(exp);
            setIsExpFormOpen(true);
          }}
        />

        <Skills
          onAddSkill={() => {
            setEditingSkill(null);
            setIsSkillFormOpen(true);
          }}
          onEditSkill={(skill) => {
            setEditingSkill(skill);
            setIsSkillFormOpen(true);
          }}
        />
      </main>

      {/* Footer Minimalis */}
      <footer className="max-w-5xl mx-auto px-4 mt-24 pt-8 border-t border-zinc-200/70 dark:border-zinc-800/70 text-center text-xs font-mono text-zinc-500">
        <p>
          © {new Date().getFullYear()} {profile?.name || "Portfolio"}. Built with React, Vite & Firebase.
        </p>
      </footer>

      <AdminDock
        onEditProfile={() => setIsProfileEditOpen(true)}
        onAddProject={() => {
          setEditingProject(null);
          setIsProjectFormOpen(true);
        }}
        onAddExperience={() => {
          setEditingExp(null);
          setIsExpFormOpen(true);
        }}
        onAddSkill={() => {
          setEditingSkill(null);
          setIsSkillFormOpen(true);
        }}
      />

      {/* Modals */}
      <LoginModal isOpen={isLoginOpen} onClose={() => setIsLoginOpen(false)} />
      <ProfileFormModal
        isOpen={isProfileEditOpen}
        onClose={() => setIsProfileEditOpen(false)}
      />
      <ProjectDetailModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
      <ProjectFormModal
        isOpen={isProjectFormOpen}
        onClose={() => setIsProjectFormOpen(false)}
        initialData={editingProject}
      />
      <ExperienceFormModal
        isOpen={isExpFormOpen}
        onClose={() => setIsExpFormOpen(false)}
        initialData={editingExp}
      />
      <SkillFormModal
        isOpen={isSkillFormOpen}
        onClose={() => setIsSkillFormOpen(false)}
        initialData={editingSkill}
      />
    </div>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <DataProvider>
        <PortfolioContent />
      </DataProvider>
    </AuthProvider>
  );
}