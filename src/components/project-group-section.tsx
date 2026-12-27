import Image from "next/image";
import type { PortfolioProject } from "@/data/portfolio";

type ProjectGroupSectionProps = {
  id: string;
  title: string;
  projects: readonly PortfolioProject[];
  headingLevel?: 2 | 3;
};

export function ProjectGroupSection({
  id,
  title,
  projects,
  headingLevel = 2,
}: ProjectGroupSectionProps) {
  const Heading = headingLevel === 2 ? "h2" : "h3";
  const ProjectHeading = headingLevel === 2 ? "h3" : "h4";
  const headingId = `project-group-${id}`;

  return (
    <section className={`project-group-section project-group-${id}`} aria-labelledby={headingId}>
      <Heading className="project-group-heading" id={headingId}>{title}</Heading>
      <div className="project-grid gallery-grid projects-masonry">
        {projects.map((project) => (
          <article className="project-card" key={project.name}>
            <div className="project-image-wrap">
              <Image
                className="project-mockup"
                src={project.image}
                alt={`${project.name} laptop mockup`}
                fill
                sizes="(max-width: 760px) 100vw, 50vw"
              />
            </div>
            <div className="project-content">
              <p className="project-category">{project.category}</p>
              <ProjectHeading>{project.name}</ProjectHeading>
              <p className="project-title">{project.title}</p>
              <p className="project-description">{project.description}</p>
              <ul className="tag-list">
                {project.technologies.map((technology) => <li key={technology}>{technology}</li>)}
              </ul>
              {(project.liveUrl || project.githubUrl) && (
                <div className="project-links">
                  {project.liveUrl && <a href={project.liveUrl} target="_blank" rel="noopener noreferrer">View Project ↗</a>}
                  {project.githubUrl && <a href={project.githubUrl} target="_blank" rel="noopener noreferrer">GitHub ↗</a>}
                </div>
              )}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
