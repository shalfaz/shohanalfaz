import { ProjectGroupSection } from "@/components/project-group-section";
import { groupedProjects } from "@/data/portfolio";

export default function ProjectsPage() {
  return (
    <div className="inner-page section-wrap projects-page">
      <header className="page-header">
        <p className="eyebrow"><span />Projects</p>
        <h1>MY LATEST PROJECTS</h1>
        <p>A selection of digital products built to solve real needs, from commerce and task services to community impact.</p>
      </header>
      {groupedProjects.map((group) => (
        <ProjectGroupSection
          key={group.id}
          id={group.id}
          title={group.title}
          projects={group.projects}
        />
      ))}
    </div>
  );
}
