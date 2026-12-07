import { createContext, useContext, useEffect, useState, useCallback } from "react";
import { getProfile, getCollectionData } from "../services/firestoreService";
import {
  DEFAULT_PROJECT_CATEGORIES,
  DEFAULT_SKILL_CATEGORIES,
} from "../constants/categories";

const DataContext = createContext();

export const usePortfolioData = () => useContext(DataContext);

const DEFAULT_PROFILE = {
  name: "Your Name",
  roles: ["Application Developer", "Data Enthusiast", "Problem Solver"],
  bio: "Building modern software solutions, data-driven systems, and impactful technology explorations.",
  statusText: "Open to Work & Collaboration",
  isAvailable: true,
  avatarUrl: "",
  cvUrl: "",
  address: "Subang, West Java, Indonesia",
  github: "https://github.com",
  linkedin: "https://linkedin.com",
  instagram: "https://instagram.com",
  youtube: "https://youtube.com",
  x: "https://x.com",
  facebook: "https://facebook.com",
  email: "your@email.com",
  projectCategories: DEFAULT_PROJECT_CATEGORIES,
  skillCategories: DEFAULT_SKILL_CATEGORIES,
};

export const DataProvider = ({ children }) => {
  const [profile, setProfile] = useState(DEFAULT_PROFILE);
  const [projects, setProjects] = useState([]);
  const [experiences, setExperiences] = useState([]);
  const [skills, setSkills] = useState([]);
  const [loadingData, setLoadingData] = useState(true);

  const refreshData = useCallback(async () => {
    setLoadingData(true);
    try {
      const [profileRes, projectsRes, expRes, skillsRes] = await Promise.all([
        getProfile(),
        getCollectionData("projects", "order"),
        getCollectionData("experiences", "order"),
        getCollectionData("skills", "order"),
      ]);

      if (profileRes) {
        setProfile({
          ...DEFAULT_PROFILE,
          ...profileRes,
          projectCategories:
            Array.isArray(profileRes.projectCategories) &&
            profileRes.projectCategories.length > 0
              ? profileRes.projectCategories
              : DEFAULT_PROJECT_CATEGORIES,
          skillCategories:
            Array.isArray(profileRes.skillCategories) &&
            profileRes.skillCategories.length > 0
              ? profileRes.skillCategories
              : DEFAULT_SKILL_CATEGORIES,
        });
      }
      setProjects(projectsRes);
      setExperiences(expRes);
      setSkills(skillsRes);
    } catch (error) {
      console.error("Gagal memuat data portofolio:", error);
    } finally {
      setLoadingData(false);
    }
  }, []);

  useEffect(() => {
    refreshData();
  }, [refreshData]);

  return (
    <DataContext.Provider
      value={{
        profile,
        projects,
        experiences,
        skills,
        loadingData,
        refreshData,
      }}
    >
      {children}
    </DataContext.Provider>
  );
};