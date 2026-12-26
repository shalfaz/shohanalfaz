import { FaLocationDot } from "react-icons/fa6";
import { experiences, personal, projects } from "@/data/portfolio";

const experience = experiences[0];
const deliveredProjectNames = new Set(["KoriKhata", "The Bengal Meridian", "Shilpalay", "Looklify"]);
const deliveredProjects = projects.filter((project) => deliveredProjectNames.has(project.name));
const achievements = [
  "Implemented strict tenant isolation and five-tier RBAC for KoriKhata's financial ledger.",
  "Built maker-checker approval pipelines for the financial voucher workflow.",
  "Developed bilingual editorial workflows for The Bengal Meridian newsroom CMS.",
  "Delivered product discovery, cart, checkout, and order workflows across Shilpalay and Looklify.",
] as const;
const metrics = [
  { value: "4", label: "Products delivered", detail: "Across finance, news, and commerce" },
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
            <span className="experience-current"><i aria-hidden="true" />Current</span>
          </header>

          <p className="experience-role-summary">
            Building multi-tenant SaaS and full-stack products for Elitebanga Group, with a focus on secure access,
            approval workflows, reliable APIs, and responsive user experiences.
          </p>

          <section className="experience-detail-section" aria-labelledby="experience-achievements-title">
            <h3 id="experience-achievements-title">Key Achievements</h3>
            <ul className="experience-achievement-list">
              {achievements.map((achievement) => <li key={achievement}>{achievement}</li>)}
            </ul>
          </section>

          <section className="experience-detail-section" aria-labelledby="experience-projects-title">
            <h3 id="experience-projects-title">Projects Delivered</h3>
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
