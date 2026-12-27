"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import {
  FaEnvelope,
  FaFolderOpen,
  FaGithub,
  FaHouse,
  FaLinkedinIn,
  FaMoon,
  FaSun,
  FaTree,
  FaUser,
  FaWater,
  FaWandMagicSparkles,
} from "react-icons/fa6";
import { navigation, personal } from "@/data/portfolio";

const logoSrc = "/images/shohanalfaz_logo.png";

const themes = [
  { id: "day", label: "Light", icon: FaSun },
  { id: "night", label: "Dark", icon: FaMoon },
  { id: "ocean", label: "Ocean / Teal", icon: FaWater },
  { id: "sunset", label: "Warm Sunset", icon: FaWandMagicSparkles },
  { id: "forest", label: "Forest", icon: FaTree },
] as const;

type Theme = (typeof themes)[number]["id"];

const footerQuickLinks = [
  { label: "Home", href: "/", icon: FaHouse },
  { label: "About", href: "/about", icon: FaUser },
  { label: "Projects", href: "/projects", icon: FaFolderOpen },
  { label: "Contact", href: "/contact", icon: FaEnvelope },
] as const;

const footerServices = [
  "Frontend Development",
  "Backend Development",
  "Responsive Design",
] as const;

function isTheme(value: string | null): value is Theme {
  return themes.some((theme) => theme.id === value);
}

export function SiteShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [theme, setTheme] = useState<Theme>("day");
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const activeTheme = themes.find((item) => item.id === theme) ?? themes[0];
  const ActiveThemeIcon = activeTheme.icon;
  const nextTheme = themes[(themes.indexOf(activeTheme) + 1) % themes.length];

  useEffect(() => {
    const saved = window.localStorage.getItem("portfolio-theme");
    const next: Theme = isTheme(saved) ? saved : "day";
    setTheme(next);
    document.documentElement.dataset.theme = next;
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  const selectTheme = (next: Theme) => {
    setTheme(next);
    document.documentElement.dataset.theme = next;
    window.localStorage.setItem("portfolio-theme", next);
  };

  return (
    <div className="app-shell">
      <div className="ambient-grid" aria-hidden="true" />
      <header className="site-header" onKeyDown={(event) => {
        if (event.key === "Escape") {
          setMenuOpen(false);
          menuButtonRef.current?.focus();
        }
      }}>
        <div className="header-inner">
          <Link className="brand" href="/" aria-label="ShohanAlfaz home">
            <Image className="brand-logo" src={logoSrc} alt="" width={80} height={71} priority />
          </Link>
          <nav id="primary-navigation" className={menuOpen ? "main-nav is-open" : "main-nav"} aria-label="Primary navigation">
            {navigation.map((item) => {
              const route = item.href.split("#")[0];
              const active = item.href === "/" ? pathname === "/" : !item.href.includes("#") && pathname.startsWith(route);
              return <Link key={item.href} href={item.href} className={active ? "active" : undefined} aria-current={active ? "page" : undefined} onClick={() => setMenuOpen(false)}>{item.label}</Link>;
            })}
          </nav>
          <div className="header-actions">
            <button
              className="theme-toggle"
              type="button"
              aria-label={`Switch color mood. Current: ${activeTheme.label}. Next: ${nextTheme.label}`}
              title={`${activeTheme.label} → ${nextTheme.label}`}
              onClick={() => selectTheme(nextTheme.id)}
            >
              <ActiveThemeIcon aria-hidden="true" />
            </button>
            <a className="button button-primary resume-button" href={personal.cvDownloadUrl} download="Shohan_Hossain_Alfaz_CV.pdf">Download Resume</a>
          </div>
          <button ref={menuButtonRef} className="menu-toggle" type="button" aria-label={menuOpen ? "Close navigation" : "Open navigation"} aria-controls="primary-navigation" aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>
            <span aria-hidden="true" /><span aria-hidden="true" />
          </button>
        </div>
      </header>
      <main>{children}</main>
      <footer className="site-footer">
        <div className="footer-inner">
          <section className="footer-column footer-identity" aria-label="About Shohan">
            <Link className="footer-logo-link" href="/" aria-label="Shohan Alfaz home">
              <Image className="footer-logo" src={logoSrc} alt="Shohan Alfaz" width={80} height={71} />
            </Link>
            <p>Software Developer building scalable full-stack web apps, SaaS platforms, AI integrations and automation.</p>
            <div className="footer-socials" aria-label="Social links">
              <a href={personal.links.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub">
                <FaGithub aria-hidden="true" />
              </a>
              <a href={personal.links.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
                <FaLinkedinIn aria-hidden="true" />
              </a>
              <a href={`mailto:${personal.email}`} aria-label="Email">
                <FaEnvelope aria-hidden="true" />
              </a>
            </div>
          </section>

          <nav className="footer-column" aria-label="Quick links">
            <h2>Quick Links</h2>
            <ul className="footer-link-list">
              {footerQuickLinks.map(({ label, href, icon: Icon }) => (
                <li key={label}>
                  <Link href={href}><Icon aria-hidden="true" />{label}</Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav className="footer-column" aria-label="Services">
            <h2>Services</h2>
            <ul className="footer-link-list footer-service-list">
              {footerServices.map((service) => (
                <li key={service}><Link href="/services">{service}</Link></li>
              ))}
            </ul>
          </nav>

          <section className="footer-column footer-contact">
            <h2>Get In Touch</h2>
            <a href={`mailto:${personal.email}`}><FaEnvelope aria-hidden="true" />{personal.email}</a>
            <p>{personal.location}</p>
            <div className="footer-contact-socials">
              <a href={personal.links.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>
              <a href={personal.links.github} target="_blank" rel="noopener noreferrer">GitHub</a>
            </div>
          </section>
        </div>
        <div className="footer-bottom">
          <div className="footer-bottom-inner">
            <p>© 2026 Shohan Hossain Alfaz. All rights reserved.</p>
            <p>Built with Next.js &amp; Tailwind CSS</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
