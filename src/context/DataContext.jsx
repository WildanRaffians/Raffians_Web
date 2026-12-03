import { createContext, useContext, useEffect, useState, useCallback } from "react";
import { getProfile, getCollectionData } from "../services/firestoreService";

const DataContext = createContext();

export const usePortfolioData = () => useContext(DataContext);

const DEFAULT_PROFILE = {
  name: "Nama Anda",
  roles: ["Application Developer", "Data Enthusiast", "Problem Solver"],
  bio: "Membangun solusi perangkat lunak modern, sistem berbasis data, dan eksplorasi teknologi yang berdampak nyata.",
  statusText: "Open to Work & Collaboration",
  isAvailable: true,
  avatarUrl: "",
  cvUrl: "",
  github: "https://github.com",
  linkedin: "https://linkedin.com",
  email: "email@anda.com",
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

      if (profileRes) setProfile({ ...DEFAULT_PROFILE, ...profileRes });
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