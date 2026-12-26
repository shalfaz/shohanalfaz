"use client";

import { useState, type CSSProperties } from "react";
import type { IconType } from "react-icons";
import { FaCode, FaServer, FaShieldHalved } from "react-icons/fa6";
import {
  SiCloudinary, SiCss, SiExpress, SiFigma, SiFirebase, SiGithub, SiGit, SiHtml5,
  SiJavascript, SiJsonwebtokens, SiMongodb, SiNextdotjs, SiNodedotjs,
  SiReact, SiSupabase, SiTailwindcss, SiTypescript, SiWordpress,
  SiGooglegemini, SiPostman, SiVercel,
} from "react-icons/si";

const categories = ["Frontend", "Backend & Database", "Tools", "Cloud & AI"] as const;
const filters = ["All Skills", ...categories] as const;
type Filter = (typeof filters)[number];
type SkillCategory = (typeof categories)[number];
type Skill = { name: string; category: SkillCategory; description: string; icon: IconType; color: string };

const skills: Skill[] = [
  { name: "HTML5", category: "Frontend", description: "Semantic structure and accessible document markup.", icon: SiHtml5, color: "#f16529" },
  { name: "CSS3", category: "Frontend", description: "Responsive layouts, visual styling, and modern CSS.", icon: SiCss, color: "#61dafb" },
  { name: "JavaScript", category: "Frontend", description: "Interactive browser behavior and application logic.", icon: SiJavascript, color: "#f7df1e" },
  { name: "React.js", category: "Frontend", description: "Component-based interfaces for interactive web products.", icon: SiReact, color: "#61dafb" },
  { name: "TypeScript", category: "Frontend", description: "Typed JavaScript for clearer application contracts.", icon: SiTypescript, color: "#3178c6" },
  { name: "Tailwind CSS", category: "Frontend", description: "Utility-first styling for responsive interfaces.", icon: SiTailwindcss, color: "#38bdf8" },
  { name: "Next.js", category: "Backend & Database", description: "React applications with routing, rendering, and full-stack features.", icon: SiNextdotjs, color: "var(--text)" },
  { name: "Node.js", category: "Backend & Database", description: "JavaScript runtime for server-side application logic.", icon: SiNodedotjs, color: "#6cc24a" },
  { name: "Express.js", category: "Backend & Database", description: "Server routing and middleware for web applications.", icon: SiExpress, color: "var(--text)" },
  { name: "REST APIs", category: "Backend & Database", description: "Structured HTTP interfaces between clients and services.", icon: FaServer, color: "#60a5fa" },
  { name: "MongoDB", category: "Backend & Database", description: "Document-based data storage for connected applications.", icon: SiMongodb, color: "#47a248" },
  { name: "Supabase", category: "Backend & Database", description: "Backend services and hosted PostgreSQL data.", icon: SiSupabase, color: "#3ecf8e" },
  { name: "Firebase Authentication", category: "Backend & Database", description: "Authentication services for connected applications.", icon: SiFirebase, color: "#ffca28" },
  { name: "JWT", category: "Backend & Database", description: "Token-based authentication and authorization workflows.", icon: SiJsonwebtokens, color: "#e84393" },
  { name: "NextAuth.js", category: "Backend & Database", description: "Session and role-based authentication for Next.js apps.", icon: FaShieldHalved, color: "#a78bfa" },
  { name: "Git", category: "Tools", description: "Distributed version control for source code.", icon: SiGit, color: "#f05032" },
  { name: "GitHub", category: "Tools", description: "Code hosting, collaboration, and project workflows.", icon: SiGithub, color: "var(--text)" },
  { name: "WordPress", category: "Tools", description: "Content management and customizable websites.", icon: SiWordpress, color: "#21759b" },
  { name: "Figma", category: "Tools", description: "Interface design and collaborative visual planning.", icon: SiFigma, color: "#f24e1e" },
  { name: "Postman", category: "Tools", description: "REST API endpoint testing, debugging, and documentation.", icon: SiPostman, color: "#ff6c37" },
  { name: "VS Code", category: "Tools", description: "Primary code editor and full-stack development environment.", icon: FaCode, color: "#007acc" },
  { name: "Cloudinary", category: "Cloud & AI", description: "Automated media upload, compression, and CDN delivery.", icon: SiCloudinary, color: "#3448c5" },
  { name: "Google Gemini API", category: "Cloud & AI", description: "Bilingual AI assistant integration with Gemini 2.5 Flash.", icon: SiGooglegemini, color: "#4285f4" },
  { name: "Vercel", category: "Cloud & AI", description: "Production deployment, preview builds, and edge hosting.", icon: SiVercel, color: "var(--text)" },
];

const categoryDescriptions: Record<SkillCategory, string> = {
  Frontend: "Interface technologies for structured, responsive, interactive web experiences.",
  "Backend & Database": "Server, API, database, and authentication tools used in connected applications.",
  Tools: "Development, collaboration, testing, and interface design tools.",
  "Cloud & AI": "Cloud media, deployment, and AI services used across product workflows.",
};

export function SkillsCatalog() {
  const [activeFilter, setActiveFilter] = useState<Filter>("All Skills");
  const visibleSkills = activeFilter === "All Skills" ? skills : skills.filter((skill) => skill.category === activeFilter);
  const groups: { category: SkillCategory; skills: Skill[] }[] = activeFilter === "All Skills"
    ? categories.map((category) => ({ category, skills: skills.filter((skill) => skill.category === category) }))
    : [{ category: activeFilter, skills: visibleSkills }];

  return (
    <>
      <div className="skills-filter-row" role="group" aria-label="Filter skills by category">
        {filters.map((filter) => (
          <button key={filter} type="button" className={activeFilter === filter ? "active" : undefined} aria-pressed={activeFilter === filter} onClick={() => setActiveFilter(filter)}>
            {filter}
          </button>
        ))}
      </div>
      <div className="skills-category-list">
        {groups.map(({ category, skills: groupSkills }) => (
          <section className="skills-category" key={category}>
            <div className="skills-category-heading"><h2>{category}</h2><p>{categoryDescriptions[category]}</p></div>
            <div className="technology-grid">
              {groupSkills.map((skill) => {
                const Icon = skill.icon;
                return (
                  <article className="technology-card" key={skill.name}>
                    <div className="technology-icon" style={{ "--icon-color": skill.color } as CSSProperties}><Icon aria-hidden="true" /></div>
                    <div><h3>{skill.name}</h3><p>{skill.description}</p></div>
                  </article>
                );
              })}
            </div>
          </section>
        ))}
      </div>
    </>
  );
}
