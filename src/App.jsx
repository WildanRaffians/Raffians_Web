import { useState } from "react";
import { AuthProvider } from "./context/AuthContext";
import { DataProvider, usePortfolioData } from "./context/DataContext";
import Navbar from "./components/layout/Navbar";
import AdminDock from "./components/layout/AdminDock";
import HeroBento from "./components/sections/HeroBento";
import Education from "./components/sections/Education";
import Experience from "./components/sections/Experience";
import Projects from "./components/sections/Projects";
import Skills from "./components/sections/Skills";
import Certifications from "./components/sections/Certifications";
import LoginModal from "./components/modals/LoginModal";
import ProfileFormModal from "./components/modals/ProfileFormModal";
import ProjectDetailModal from "./components/modals/ProjectDetailModal";
import ProjectFormModal from "./components/modals/ProjectFormModal";
import ExperienceFormModal from "./components/modals/ExperienceFormModal";
import SkillFormModal from "./components/modals/SkillFormModal";
import CategoryManagerModal from "./components/modals/CategoryManagerModal";

function PortfolioContent() {
  const { profile } = usePortfolioData();
  const [isLoginOpen, setIsLoginOpen] = useState(false);
  const [isProfileEditOpen, setIsProfileEditOpen] = useState(false);

  // State Proyek
  const [selectedProject, setSelectedProject] = useState(null);
  const [isProjectFormOpen, setIsProjectFormOpen] = useState(false);
  const [editingProject, setEditingProject] = useState(null);

  // State Pendidikan & Pengalaman
  const [isExpFormOpen, setIsExpFormOpen] = useState(false);
  const [editingExp, setEditingExp] = useState(null);
  const [expDefaultType, setExpDefaultType] = useState("Internship");

  // State Skill
  const [isSkillFormOpen, setIsSkillFormOpen] = useState(false);
  const [editingSkill, setEditingSkill] = useState(null);

  // State Pengelola Kategori ("project" | "skill" | null)
  const [categoryModalMode, setCategoryModalMode] = useState(null);

  const openEducationForm = (item = null) => {
    setEditingExp(item);
    setExpDefaultType("Education");
    setIsExpFormOpen(true);
  };

  const openExperienceForm = (item = null) => {
    setEditingExp(item);
    setExpDefaultType("Internship");
    setIsExpFormOpen(true);
  };

  const openCertificationForm = (item = null) => {
    setEditingExp(item);
    setExpDefaultType("Certification");
    setIsExpFormOpen(true);
  };

  return (
    <div className="min-h-screen pb-36 md:pb-24">
      <Navbar onOpenLogin={() => setIsLoginOpen(true)} />

      <main className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-12 pt-24 sm:pt-28 space-y-24">
        <HeroBento onEditProfile={() => setIsProfileEditOpen(true)} />

        <Education
          onAddEducation={() => openEducationForm(null)}
          onEditEducation={(edu) => openEducationForm(edu)}
        />

        <Experience
          onAddExperience={() => openExperienceForm(null)}
          onEditExperience={(exp) => openExperienceForm(exp)}
        />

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
          onManageCategories={() => setCategoryModalMode("project")}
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
          onManageCategories={() => setCategoryModalMode("skill")}
        />

        <Certifications
          onAddCertification={() => openCertificationForm(null)}
          onEditCertification={(cert) => openCertificationForm(cert)}
        />
      </main>

      {/* Footer Minimalis */}
      <footer className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-12 mt-24 pt-8 border-t border-zinc-200/70 dark:border-zinc-800/70 text-center text-xs font-mono text-zinc-500">
        <p>
          © {new Date().getFullYear()} {profile?.name || "Portfolio"}. Built with React, Vite & Firebase. 
        </p>
        <p className="mt-1">
          <a
            href="https://github.com/WildanRaffians/Raffians_Web"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-indigo-500 transition-colors"
          >
            https://github.com/WildanRaffians/Raffians_Web
          </a>
        </p>
      </footer>

      <AdminDock
        onEditProfile={() => setIsProfileEditOpen(true)}
        onAddEducation={() => openEducationForm(null)}
        onAddExperience={() => openExperienceForm(null)}
        onAddProject={() => {
          setEditingProject(null);
          setIsProjectFormOpen(true);
        }}
        onAddSkill={() => {
          setEditingSkill(null);
          setIsSkillFormOpen(true);
        }}
        onAddCertification={() => openCertificationForm(null)}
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
        defaultType={expDefaultType}
      />
      <SkillFormModal
        isOpen={isSkillFormOpen}
        onClose={() => setIsSkillFormOpen(false)}
        initialData={editingSkill}
      />
      {categoryModalMode && (
        <CategoryManagerModal
          key={categoryModalMode}
          mode={categoryModalMode}
          onClose={() => setCategoryModalMode(null)}
        />
      )}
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