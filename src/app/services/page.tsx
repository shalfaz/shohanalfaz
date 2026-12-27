import { experiences, projects } from "@/data/portfolio";
import { serviceOffers } from "@/data/services";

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
        {serviceOffers.map((service) => {
          const Icon = service.icon;
          return (
            <article className="service-offer-card" key={service.title}>
              <div className="service-offer-icon"><Icon aria-hidden="true" /></div>
              <h2>{service.title}</h2>
              <p className="service-offer-description">{service.description}</p>
              <ul className="service-tech-list" aria-label={`${service.title} capabilities`}>
                {service.capabilities.map((capability) => <li key={capability}>{capability}</li>)}
              </ul>
              <p className="service-proof"><span>Proven:</span>{service.proof}</p>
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
