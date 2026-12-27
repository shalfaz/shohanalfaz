export const personal = {
  name: "Shohan Hossain Alfaz",
  initials: "SHA",
  role: "Junior Software Engineer",
  summary: "Aspiring Software Engineer with hands-on experience building responsive web applications and e-commerce platforms using React.js, Next.js, and TypeScript. Passionate about creating impactful digital solutions and contributing to innovative development teams.",
  location: "Dhaka, Bangladesh",
  email: "sh.alfaz.dev@gmail.com",
  cvDownloadUrl: "/Shohan_Hossain_Alfaz_CV.pdf",
  links: {
    portfolio: "https://shohanalfaz.vercel.app/",
    linkedin: "https://www.linkedin.com/in/shohan-hossain-alfaz-2bb5a8449",
    github: "https://github.com/shalfaz",
  },
} as const;

export const navigation = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Experience", href: "/experience" },
  { label: "Services", href: "/services" },
  { label: "Projects", href: "/projects" },
  { label: "Contact", href: "/contact" },
] as const;

export const skillGroups = [
  { name: "Frontend", skills: ["HTML5", "CSS3", "JavaScript", "React.js", "TypeScript", "Tailwind CSS"] },
  { name: "Backend & Database", skills: ["Next.js", "Node.js", "Express.js", "MongoDB", "REST APIs", "Supabase", "Firebase Auth", "JWT"] },
  { name: "Tools", skills: ["Git", "GitHub", "WordPress", "Figma"] },
] as const;

export type ProjectGroupId = "featured" | "elitebanga" | "client";

export type PortfolioProject = {
  name: string;
  category: string;
  title: string;
  description: string;
  technologies: string[];
  image: string;
  liveUrl: string;
  githubUrl?: string;
  group: ProjectGroupId;
};

export const projects: PortfolioProject[] = [
  {
    name: "MergeGuard",
    group: "featured",
    category: "AI DEVTOOL",
    title: "AI-Powered GitHub PR Reviewer & Auto-Fixer",
    description:
      "AI-powered GitHub PR reviewer and auto-fixer with webhook signature verification, static security checks, /fix auto-fix commits with protected-branch guards, and analytics.",
    technologies: ["Next.js", "TypeScript", "MongoDB", "Octokit", "Gemini API"],
    image: "/images/mergeguard_web.png",
    liveUrl: "https://mergeguard-co.vercel.app",
    githubUrl: "https://github.com/shalfaz/mergeguard",
  },
  {
    name: "TaskAnt",
    group: "featured",
    category: "MARKETPLACE",
    title: "Local Task & Delivery Assistance Marketplace",
    description:
      "Community-driven task and delivery marketplace across 8 service categories featuring peer-to-peer bidding, hybrid Firebase + HTTP-only JWT auth, and a bilingual Gemini AI support assistant.",
    technologies: ["Next.js", "TypeScript", "MongoDB", "Firebase", "Gemini API"],
    image: "/images/taskant_web.png",
    liveUrl: "https://taskant.vercel.app/login",
    githubUrl: "https://github.com/shalfaz/taskant",
  },
  {
    name: "Kotodur",
    group: "featured",
    category: "URBAN TRANSIT",
    title: "Urban Transit & Bus-Tracking Web App",
    description:
      "Urban transit, bus-bunching simulation, and route-discovery web application built to simplify daily public commute navigation.",
    technologies: ["Next.js", "TypeScript", "Tailwind CSS"],
    image: "/images/kotodur_web.png",
    liveUrl: "https://kotodur.vercel.app/",
    githubUrl: "https://github.com/shalfaz/kotodur",
  },
  {
    name: "KoriKhata",
    group: "elitebanga",
    category: "FINANCIAL SAAS",
    title: "Multi-Tenant Financial Ledger & Expense SaaS",
    description:
      "Multi-tenant BDT (৳) financial ledger and expense management platform for Elitebanga Group with strict tenant isolation, 5-tier RBAC, and maker-checker voucher approval pipelines.",
    technologies: ["Next.js 16", "TypeScript", "MongoDB", "NextAuth.js", "Cloudinary"],
    image: "/images/korikhata_web.png",
    liveUrl: "https://korikhata.vercel.app/",
    githubUrl: "https://github.com/shalfaz/korikhata",
  },
  {
    name: "Shilpalay",
    group: "elitebanga",
    category: "E-COMMERCE",
    title: "Fashion & Heritage E-Commerce Platform",
    description:
      "Full-stack fashion and heritage e-commerce platform featuring synchronized Light theme persistence, dynamic product filtering, persistent cart, and checkout workflows.",
    technologies: ["Next.js", "JavaScript", "MongoDB", "NextAuth.js", "Tailwind CSS"],
    image: "/images/shilpalay_web.png",
    liveUrl: "https://shilpalay.vercel.app/",
    githubUrl: "https://github.com/shalfaz/shilpalay",
  },
  {
    name: "Looklify",
    group: "elitebanga",
    category: "E-COMMERCE",
    title: "Cosmetics E-Commerce Platform",
    description:
      "Full-stack cosmetics e-commerce platform with category-based discovery, responsive product grids, order management, and Cloudinary media optimization.",
    technologies: ["Next.js", "JavaScript", "MongoDB", "NextAuth.js", "Tailwind CSS"],
    image: "/images/looklify_web.png",
    liveUrl: "https://looklify.vercel.app/",
    githubUrl: "https://github.com/shalfaz/looklify",
  },
  {
    name: "One World Hands",
    group: "client",
    category: "SOCIAL IMPACT",
    title: "NGO & Donation Management Platform",
    description:
      "NGO and donation management platform supporting dynamic fundraising campaigns, bilingual (English/Bengali) UI, and role-based dashboards for Admins and Volunteers.",
    technologies: ["Next.js", "TypeScript", "MongoDB", "NextAuth.js", "Tailwind CSS"],
    image: "/images/oneworldhands_web.png",
    liveUrl: "https://one-world-hands.vercel.app/",
    githubUrl: "https://github.com/shalfaz/one-world-hands",
  },
  {
    name: "The Bengal Meridian",
    group: "client",
    category: "DIGITAL NEWS",
    title: "Bilingual Digital News Portal & Newsroom CMS",
    description:
      "International-standard bilingual (EN | বাং) digital news portal and newsroom CMS with structured editorial workflows, category/article views, and media optimization.",
    technologies: ["Next.js", "TypeScript", "MongoDB", "Cloudinary", "Tailwind CSS"],
    image: "/images/tbm_web.png",
    liveUrl: "https://the-bengal-meridian.vercel.app/",
    githubUrl: "https://github.com/shalfaz/the-bengal-meridian",
  },
];

export const projectGroups = [
  { id: "featured", title: "Featured Projects" },
  { id: "elitebanga", title: "Elitebanga Group Projects" },
  { id: "client", title: "Client Projects" },
] as const;

export const groupedProjects = projectGroups.map((group) => ({
  ...group,
  projects: projects.filter((project) => project.group === group.id),
}));

export const education = [
  {
    institution: "University of Liberal Arts Bangladesh (ULAB), Dhaka",
    degree: "B.Sc. in Computer Science and Engineering",
    duration: "2024 – Present",
    grade: "CGPA: 3.52 / 4.00 (Ongoing)",
    startYear: 2024,
    current: true,
  },
  {
    institution: "North South University (NSU), Dhaka",
    degree: "Bachelor of Business Administration",
    duration: "2023 – 2023",
    grade: "CGPA: 3.12 / 4.00 (Incomplete)",
    startYear: 2023,
    current: false,
  },
  {
    institution: "BAF Shaheen College, Dhaka (Bangladesh Air Force)",
    degree: "Higher Secondary Certificate (HSC), Science",
    duration: "2020 – 2022",
    grade: "GPA: 5.00 / 5.00",
    startYear: 2020,
    current: false,
  },
  {
    institution: "Pabna Zilla School, Pabna",
    degree: "Secondary School Certificate (SSC), Science",
    duration: "2011 – 2020",
    grade: "GPA: 5.00 / 5.00",
    startYear: 2011,
    current: false,
  },
] as const;

export const experiences = [
  {
    role: "Software Engineering Intern (Project-Based)",
    company: "Elitebanga Group",
    project: "KoriKhata, Shilpalay, Looklify",
    period: "Mar 2026 – Dec 2026",
    detail: "Multi-branch BDT ledger with strict tenant isolation, branch-level controls, 5-tier RBAC, and maker-checker voucher approvals (KoriKhata); responsive storefronts, checkout flows, lean queries, and Cloudinary media optimization (Shilpalay, Looklify).",
    technologies: ["Next.js 16", "TypeScript", "React", "MongoDB", "Mongoose", "NextAuth.js", "Cloudinary", "Tailwind CSS"],
  },
] as const;

export const activities = [
  {
    name: "ULAB CSE Hackathon",
    detail: "Participant and team leader; led team collaboration on problem-solving, idea development, and project presentation.",
    type: "HACKATHON",
  },
  {
    name: "Idea Hunter 4.0",
    detail: "Participant and team leader representing ULAB in a business and innovation competition.",
    type: "INNOVATION",
  },
  {
    name: "University Club Day 2025",
    detail: "Event manager coordinating logistics, volunteers, and promotion.",
    type: "COMMUNITY",
  },
  {
    name: "Rotary International",
    detail: "Volunteer since 2018; contributed to health, education, and environmental awareness initiatives.",
    type: "VOLUNTEERING",
  },
] as const;
