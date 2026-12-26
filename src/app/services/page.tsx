import {
  FaCartShopping,
  FaCode,
  FaGaugeHigh,
  FaLayerGroup,
  FaUsers,
  FaWandMagicSparkles,
} from "react-icons/fa6";
import { experiences, projects } from "@/data/portfolio";

const services = [
  {
    title: "Full-Stack Web Applications",
    description: "Responsive products built end to end, from user-facing interfaces to APIs and data workflows.",
    technologies: ["React", "Next.js", "MongoDB"],
    proof: "TaskAnt, Kotodur, and One World Hands span marketplace, transit, and community products.",
    icon: FaCode,
  },
  {
    title: "Next.js & TypeScript Systems",
    description: "Typed, maintainable applications with reusable UI and dependable server-side workflows.",
    technologies: ["Next.js", "TypeScript", "Tailwind CSS"],
    proof: "The stack powers projects including MergeGuard and KoriKhata.",
    icon: FaLayerGroup,
  },
  {
    title: "Multi-Tenant SaaS & RBAC",
    description: "Tenant-aware data boundaries, permission-based features, and controlled approval workflows.",
    technologies: ["MongoDB", "Next.js", "RBAC"],
    proof: "KoriKhata includes strict tenant isolation, 5-tier RBAC, and maker-checker approvals.",
    icon: FaUsers,
  },
  {
    title: "AI Integrations & Automation",
    description: "Useful AI and automation workflows integrated into products and developer tools.",
    technologies: ["Gemini API", "TypeScript", "Octokit"],
    proof: "TaskAnt has a Gemini assistant; MergeGuard handles PR review and auto-fix workflows.",
    icon: FaWandMagicSparkles,
  },
  {
    title: "E-Commerce Platforms",
    description: "Storefronts with product discovery, account and order flows, and checkout experiences.",
    technologies: ["Next.js", "MongoDB", "Cloudinary"],
    proof: "Shilpalay and Looklify demonstrate full-stack commerce work.",
    icon: FaCartShopping,
  },
  {
    title: "UI/UX & Performance Optimization",
    description: "Responsive interfaces, clear interaction patterns, and optimized media across devices.",
    technologies: ["React", "Tailwind CSS", "Cloudinary"],
    proof: "Portfolio projects use responsive layouts and Cloudinary media optimization.",
    icon: FaGaugeHigh,
  },
] as const;

const metrics = [
  {
    value: String(projects.length),
    label: "Projects featured",
    detail: "SaaS, commerce, developer tools, and community products.",
  },
  {
    value: experiences[0].period,
    label: "Current experience",
    detail: `${experiences[0].role} · ${experiences[0].company}`,
  },
  {
    value: "Full-stack",
    label: "Delivery focus",
    detail: "Interfaces, APIs, authentication, and data workflows.",
  },
  {
    value: "5-tier RBAC",
    label: "Security pattern",
    detail: "Implemented in the KoriKhata financial ledger platform.",
  },
] as const;

export default function ServicesPage() {
  return (
    <div className="inner-page section-wrap services-page">
      <header className="page-header services-page-header">
        <p className="eyebrow"><span />Services</p>
        <h1>Web products built for <em>real workflows.</em></h1>
        <p>From full-stack applications to multi-tenant platforms, I build practical digital products grounded in the work shown below.</p>
      </header>

      <section className="services-grid" aria-label="Development services">
        {services.map((service) => {
          const Icon = service.icon;
          return (
            <article className="service-offer-card" key={service.title}>
              <div className="service-offer-icon"><Icon aria-hidden="true" /></div>
              <h2>{service.title}</h2>
              <p className="service-offer-description">{service.description}</p>
              <ul className="service-tech-list" aria-label={`${service.title} technologies`}>
                {service.technologies.map((technology) => <li key={technology}>{technology}</li>)}
              </ul>
              <p className="service-proof"><span>Project proof</span>{service.proof}</p>
            </article>
          );
        })}
      </section>

      <section className="service-metrics" aria-label="Experience and delivery highlights">
        {metrics.map((metric) => (
          <article className="service-metric-card" key={metric.label}>
            <strong>{metric.value}</strong>
            <h2>{metric.label}</h2>
            <p>{metric.detail}</p>
          </article>
        ))}
      </section>
    </div>
  );
}
