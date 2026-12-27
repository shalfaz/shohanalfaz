import Image from "next/image";
import Link from "next/link";
import { FaEnvelope, FaGithub, FaLinkedinIn, FaLocationDot } from "react-icons/fa6";
import { SiGithub, SiGmail } from "react-icons/si";
import { HeroRoleRotator } from "@/components/hero-role-rotator";
import { personal, projects } from "@/data/portfolio";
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

      <section className="section-wrap home-about-preview" aria-labelledby="home-about-title">
        <div className="home-about-copy">
          <p className="eyebrow"><span />About Me</p>
          <h2 id="home-about-title">Building useful products, from interface to infrastructure.</h2>
          <p>I create responsive web apps, SaaS platforms, and e-commerce experiences backed by dependable APIs and data workflows.</p>
          <Link className="button button-primary home-about-link" href="/about">Know More <span aria-hidden="true">→</span></Link>
        </div>
        <dl className="home-about-facts">
          <div><dt>Role</dt><dd>{personal.role}</dd></div>
          <div><dt>Focus</dt><dd>Full-Stack Web, SaaS, AI &amp; APIs</dd></div>
          <div><dt>Location</dt><dd>{personal.location}</dd></div>
        </dl>
      </section>

      <section className="section-wrap home-services-preview" aria-labelledby="home-services-title">
        <div className="section-heading-row">
          <div className="section-heading">
            <p className="eyebrow"><span />Services</p>
            <h2 id="home-services-title">Web services for real products.</h2>
            <p>From custom websites to full-stack applications, focused on dependable outcomes.</p>
          </div>
          <Link className="text-link" href="/services">View all services →</Link>
        </div>
        <div className="services-grid home-services-grid">
          {serviceOffers.slice(0, 3).map((service) => {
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
      </section>

      <section className="section-wrap section-block projects-page">
        <div className="section-heading-row">
          <div className="section-heading"><p className="eyebrow"><span />Selected work</p><h2>MY LATEST PROJECTS</h2><p>A selection of web platforms built around practical user needs.</p></div>
          <Link className="text-link" href="/projects">View all projects →</Link>
        </div>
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
                <h2>{project.name}</h2>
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

      <section className="section-wrap home-contact-preview" aria-labelledby="home-contact-title">
        <div className="home-contact-card">
          <div className="home-contact-copy">
            <p className="eyebrow"><span />Get In Touch</p>
            <h2 id="home-contact-title">Have a project in mind?</h2>
            <p>Let&apos;s discuss how thoughtful web development can bring it to life.</p>
            <Link className="button button-primary" href="/contact">Contact Me <span aria-hidden="true">→</span></Link>
          </div>
          <div className="home-contact-details">
            <a className="home-contact-item" href={`mailto:${personal.email}`}>
              <FaEnvelope aria-hidden="true" />
              <span><small>Email</small><strong>{personal.email}</strong></span>
            </a>
            <div className="home-contact-item">
              <FaLocationDot aria-hidden="true" />
              <span><small>Location</small><strong>{personal.location}</strong></span>
            </div>
            <div className="home-contact-socials" aria-label="Social profiles">
              <a href={personal.links.github} target="_blank" rel="noopener noreferrer"><FaGithub aria-hidden="true" />GitHub</a>
              <a href={personal.links.linkedin} target="_blank" rel="noopener noreferrer"><FaLinkedinIn aria-hidden="true" />LinkedIn</a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
