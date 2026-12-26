"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { FaMoon, FaSun, FaTree, FaWater, FaWandMagicSparkles } from "react-icons/fa6";
import { navigation, personal } from "@/data/portfolio";

const themes = [
  { id: "day", label: "Light", icon: FaSun },
  { id: "night", label: "Dark", icon: FaMoon },
  { id: "ocean", label: "Ocean / Teal", icon: FaWater },
  { id: "sunset", label: "Warm Sunset", icon: FaWandMagicSparkles },
  { id: "forest", label: "Forest", icon: FaTree },
] as const;

type Theme = (typeof themes)[number]["id"];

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
            <Image className="brand-logo" src="/images/shohanalfaz_logo.png" alt="" width={64} height={64} priority />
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
          <div><Link className="footer-brand" href="/">ShohanAlfaz</Link><p>Junior Software Engineer in Dhaka, Bangladesh.</p></div>
          <div className="footer-links"><a href={`mailto:${personal.email}`}>Email</a><a href={personal.links.github} target="_blank" rel="noopener noreferrer">GitHub</a><a href={personal.links.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a></div>
          <p className="copyright">© {new Date().getFullYear()} Shohan Hossain Alfaz</p>
        </div>
      </footer>
    </div>
  );
}
