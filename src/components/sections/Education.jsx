import { GraduationCap } from "lucide-react";
import { usePortfolioData } from "../../context/DataContext";
import TimelineSection from "./TimelineSection";

export default function Education({ onAddEducation, onEditEducation }) {
  const { experiences } = usePortfolioData();
  const educationItems = experiences.filter((item) => item.type === "Education");

  return (
    <TimelineSection
      id="education"
      eyebrow="Academic Background"
      title="Education"
      emptyText="No education history added yet."
      deleteLabel="education"
      items={educationItems}
      organizationIcon={GraduationCap}
      onAdd={onAddEducation}
      onEdit={onEditEducation}
    />
  );
}
