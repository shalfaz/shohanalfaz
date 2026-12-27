import { FaLocationDot } from "react-icons/fa6";
import { experiences, personal, projects } from "@/data/portfolio";

const experience = experiences[0];
const deliveredProjects = projects.filter((project) => project.group === "elitebanga");
const achievements = [
  "KoriKhata: Multi-branch BDT ledger with strict tenant isolation, branch-level controls, 5-tier RBAC, and maker-checker voucher approvals.",
  "Shilpalay and Looklify: Responsive storefronts, checkout flows, lean queries, and Cloudinary media optimization.",
] as const;
const metrics = [
  { value: String(deliveredProjects.length), label: "Group projects", detail: "Across finance and commerce" },
  { value: "5-tier", label: "Role-based access", detail: "KoriKhata RBAC model" },
  { value: "2", label: "E-commerce platforms", detail: "Shilpalay and Looklify" },
  { value: "Multi-tenant", label: "SaaS workflows", detail: "Financial ledger and approvals" },
] as const;

export default function ExperiencePage() {
  return (
    <div className="inner-page section-wrap experience-page">
      <header className="page-header">
        <p className="eyebrow"><span />Experience</p>
        <h1>Engineering work with real-world impact.</h1>
        <p>Product engineering across multi-tenant SaaS, financial workflows, and e-commerce systems.</p>
      </header>

      <section className="experience-timeline" aria-label="Professional experience timeline">
        <div className="experience-timeline-rail" aria-hidden="true">
          <span className="experience-status-node" />
        </div>
        <article className="experience-entry" aria-labelledby="experience-role-title">
          <header className="experience-role-heading">
            <div>
              <p className="experience-period">{experience.period}</p>
              <h2 id="experience-role-title">{experience.role}</h2>
              <p className="experience-company">{experience.company}</p>
              <p className="experience-location"><FaLocationDot aria-hidden="true" /> {personal.location}</p>
            </div>
          </header>

          <p className="experience-role-summary">
            Project-based engineering internship delivering financial SaaS and e-commerce applications for Elitebanga Group.
          </p>

          <section className="experience-detail-section" aria-labelledby="experience-achievements-title">
            <h3 id="experience-achievements-title">Highlights</h3>
            <ul className="experience-achievement-list">
              {achievements.map((achievement) => <li key={achievement}>{achievement}</li>)}
            </ul>
          </section>

          <section className="experience-detail-section" aria-labelledby="experience-projects-title">
            <h3 id="experience-projects-title">Elitebanga Group Projects</h3>
            <div className="experience-project-links">
              {deliveredProjects.map((project) => (
                <a className="experience-project-pill" href={project.liveUrl} key={project.name} target="_blank" rel="noopener noreferrer">
                  {project.name}<span aria-hidden="true">↗</span>
                </a>
              ))}
            </div>
          </section>

          <section className="experience-detail-section" aria-labelledby="experience-stack-title">
            <h3 id="experience-stack-title">Technology Stack</h3>
            <ul className="tag-list experience-tech-list" aria-label="Role technologies">
              {experience.technologies.map((technology) => <li key={technology}>{technology}</li>)}
            </ul>
          </section>
        </article>
      </section>

      <section className="experience-metrics-section" aria-label="Experience metrics">
        <div className="experience-metrics-grid">
          {metrics.map((metric) => (
            <article className="experience-metric-card" key={metric.label}>
              <strong>{metric.value}</strong>
              <h2>{metric.label}</h2>
              <p>{metric.detail}</p>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
