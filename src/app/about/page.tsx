import Image from "next/image";
import Link from "next/link";
import { FaGraduationCap, FaLocationDot } from "react-icons/fa6";
import { SiNextdotjs, SiReact, SiTypescript } from "react-icons/si";
import { SkillsCatalog } from "@/components/skills-catalog";
import { activities, education, personal } from "@/data/portfolio";

const sortedEducation = [...education].sort((a, b) => b.startYear - a.startYear);

export default function AboutPage() {
  return (
    <div className="inner-page section-wrap about-page">
      <section className="about-hero" aria-labelledby="about-title">
        <div className="about-profile">
          <div className="about-profile-glow" aria-hidden="true" />
          <div className="about-profile-card">
            <Image
              src="/images/herobanner.jpg"
              alt="Shohan Hossain Alfaz"
              fill
              priority
              sizes="(max-width: 760px) 80vw, 400px"
              className="about-profile-image"
            />
            <div className="about-profile-caption">
              <span>Based in</span>
              <strong><FaLocationDot aria-hidden="true" /> {personal.location}</strong>
            </div>
          </div>
          <div className="about-tech-badge about-tech-react"><SiReact aria-hidden="true" /> React.js</div>
          <div className="about-tech-badge about-tech-next"><SiNextdotjs aria-hidden="true" /> Next.js</div>
          <div className="about-tech-badge about-tech-typescript"><SiTypescript aria-hidden="true" /> TypeScript</div>
        </div>

        <div className="about-hero-copy">
          <p className="eyebrow"><span />About me</p>
          <h1 id="about-title">Shohan Hossain Alfaz</h1>
          <p className="about-hero-role">Junior Software Engineer <span>·</span> Building for the web</p>
          <p className="text-left sm:text-justify">I&apos;m a Junior Software Engineer focused on building scalable full-stack web applications, multi-tenant SaaS platforms, and thoughtful digital experiences. Working across React, Next.js, TypeScript, and MongoDB, I bring together polished frontend interfaces with robust APIs and database architectures.</p>
          <p className="text-left sm:text-justify">My work spans multi-tenant financial ledger systems (KoriKhata), full-stack e-commerce platforms (Shilpalay and Looklify), and AI-integrated marketplaces (TaskAnt). I care deeply about clean, maintainable implementation, role-based security, and intuitive interfaces that make complex workflows feel effortless.</p>
          <div className="about-hero-actions">
            <Link className="button button-primary" href="/contact">Contact me <span aria-hidden="true">→</span></Link>
            <a className="button button-secondary" href={personal.cvDownloadUrl} target="_blank" rel="noopener noreferrer" download="Shohan_Hossain_Alfaz_CV.pdf">Download CV <span aria-hidden="true">↓</span></a>
          </div>
          <div className="about-quick-facts">
            <div><span>Role</span><strong>Junior Software Engineer</strong></div>
            <div><span>Focus</span><strong>SaaS, E-Commerce &amp; Web Apps</strong></div>
            <div><span>Location</span><strong>{personal.location}</strong></div>
          </div>
        </div>
      </section>

      <section className="content-section about-skills-section" aria-labelledby="about-skills-title">
        <div className="section-heading">
          <p className="eyebrow"><span />Skills</p>
          <h2 id="about-skills-title">Skills &amp; Technologies</h2>
          <p>Tools and technologies I use across interface, backend, cloud, and AI work.</p>
        </div>
        <SkillsCatalog />
      </section>

      <section className="content-section about-education-section" aria-labelledby="about-education-title">
        <header className="about-section-heading">
          <p className="eyebrow"><span />Education</p>
          <h2 id="about-education-title">Academic Foundation</h2>
          <p>ULAB Computer Science and Engineering, alongside my earlier studies.</p>
        </header>
        <div className="about-timeline about-timeline-education">
          {sortedEducation.map((item) => (
            <article className={`about-timeline-entry${item.current ? " is-current" : ""}`} key={item.institution}>
              <span className="about-timeline-milestone" aria-hidden="true" />
              <div className="about-timeline-card">
                <div className="about-timeline-card-heading">
                  <span className="about-timeline-icon" aria-hidden="true"><FaGraduationCap /></span>
                  <p className="about-timeline-date">{item.duration}</p>
                </div>
                <h3>{item.institution}</h3>
                <p className="about-timeline-institution">{item.degree}</p>
                <p className="about-timeline-grade">{item.grade}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="content-section about-activities-section">
        <div className="section-heading">
          <p className="eyebrow"><span />Leadership &amp; activities</p>
          <h2>Beyond the code</h2>
        </div>
        <div className="timeline-grid">
          {activities.map((item) => (
            <article className="timeline-card" key={item.name}>
              <span>{item.type}</span>
              <h3>{item.name}</h3>
              <p>{item.detail}</p>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
