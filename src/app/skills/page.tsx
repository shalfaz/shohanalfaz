import { SkillsCatalog } from "@/components/skills-catalog";

export default function SkillsPage() {
  return (
    <div className="inner-page section-wrap skills-page">
      <header className="page-header skills-page-header">
        <p className="eyebrow"><span />Skills</p>
        <h1>Skills &amp; Technologies</h1>
        <p>Technologies and tools I use to build modern, responsive web applications.</p>
      </header>
      <SkillsCatalog />
    </div>
  );
}
