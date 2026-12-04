import { Briefcase } from "lucide-react";
import { usePortfolioData } from "../../context/DataContext";
import TimelineSection from "./TimelineSection";

export default function Experience({ onAddExperience, onEditExperience }) {
  const { experiences } = usePortfolioData();
  const workItems = experiences.filter(
    (item) => item.type !== "Education" && item.type !== "Certification"
  );

  return (
    <TimelineSection
      id="experience"
      eyebrow="Career & Journey"
      title="Work Experience"
      emptyText="No work experience added yet."
      deleteLabel="experience"
      items={workItems}
      organizationIcon={Briefcase}
      onAdd={onAddExperience}
      onEdit={onEditExperience}
    />
  );
}