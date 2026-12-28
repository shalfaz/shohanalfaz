import Image from "next/image";
import Link from "next/link";
import { FaLinkedinIn } from "react-icons/fa6";
import { SiGithub, SiGmail } from "react-icons/si";
import { HomeContactSection } from "@/components/home-contact-section";
import { ProjectGroupSection } from "@/components/project-group-section";
import { HeroRoleRotator } from "@/components/hero-role-rotator";
import { groupedProjects, personal } from "@/data/portfolio";
import { serviceOffers } from "@/data/services";

export default function Home() {
  return (
    <div className="home-page">
      <section className="hero reference-hero section-wrap">
        <div className="hero-copy reference-copy">
          <h1><span>Hi, I&apos;m</span><em>Shohan Hossain Alfaz</em></h1>
          <HeroRoleRotator />
          <p className="hero-tagline">Crafting Next-Level Web Experiences for a World That Never Stands Still.</p>
          <div className="hero-actions reference-actions">
            <a className="button button-primary" href={personal.cvDownloadUrl} download="Shohan_Hossain_Alfaz_CV.pdf">Download Resume</a>
            <a className="button button-fiverr" href="https://www.fiverr.com/shohanalfaz" target="_blank" rel="noopener noreferrer">Hire Me on Fiverr</a>
          </div>
          <div className="hero-connect-row">
            <div className="hero-social-row">
              <a href={personal.links.github} target="_blank" rel="noopener noreferrer" aria-label="Visit Shohan on GitHub" title="GitHub"><SiGithub className="social-brand github-brand" aria-hidden="true" /></a>
              <a href={personal.links.linkedin} target="_blank" rel="noopener noreferrer" aria-label="Visit Shohan on LinkedIn" title="LinkedIn"><FaLinkedinIn className="social-brand linkedin-brand" aria-hidden="true" /></a>
              <a href={`mailto:${personal.email}`} aria-label={`Email Shohan at ${personal.email}`} title="Email Shohan"><SiGmail className="social-brand gmail-brand" aria-hidden="true" /></a>
            </div>
            <div className="hero-mini-stats" aria-label="Experience and project statistics">
              <div><strong>2+</strong><span>Years Experience</span></div>
              <div><strong>15+</strong><span>Projects</span></div>
              <div><strong>5+</strong><span>Client Deals</span></div>
            </div>
          </div>
        </div>
        <div className="hero-visual reference-visual" aria-label="Abstract developer workspace">
          <div className="visual-ring ring-one" />
          <div className="visual-ring ring-two" />
          <div className="visual-ring ring-three" />
          <div className="developer-card profile-card">
            <Image src="/images/herobanner.jpg" alt="Shohan Hossain Alfaz" fill priority sizes="(max-width: 760px) 88vw, 390px" className="profile-image" />
            <div className="developer-card-status"><i /> AVAILABLE FOR OPPORTUNITIES</div>
          </div>
          <div className="tech-chip chip-react"><span>⚛</span> React.js</div>
          <div className="tech-chip chip-next"><span>N</span> Next.js</div>
          <div className="tech-chip chip-ts"><span>TS</span> TypeScript</div>
        </div>
      </section>

      <section className="section-wrap home-services-preview" aria-labelledby="home-services-title">
        <div className="section-heading-row">
          <div className="section-heading">
            <p className="eyebrow"><span />Services</p>
            <h2 id="home-services-title">Services built around your goals.</h2>
            <p>Practical web, SaaS, automation, and commerce solutions.</p>
          </div>
        </div>
        <div className="services-grid home-services-grid">
          {serviceOffers.slice(0, 6).map((service) => {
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
        </div>
        <div className="home-services-cta">
          <Link className="button button-primary" href="/services">Know All</Link>
        </div>
      </section>

      <section className="section-wrap section-block projects-page home-projects-page">
        <div className="section-heading-row">
          <div className="section-heading"><p className="eyebrow"><span />Selected work</p><h2>MY LATEST PROJECTS</h2><p>Featured products, group work, and client projects.</p></div>
          <Link className="text-link" href="/projects">View all projects →</Link>
        </div>
        {groupedProjects.map((group) => (
          <ProjectGroupSection
            key={group.id}
            id={group.id}
            title={group.title}
            projects={group.projects.filter((project) => project.name !== "Kotodur" && project.name !== "Looklify")}
            headingLevel={3}
          />
        ))}
        <div className="home-projects-cta">
          <Link className="button button-primary" href="/projects">View All</Link>
        </div>
      </section>

      <HomeContactSection />
    </div>
  );
}
