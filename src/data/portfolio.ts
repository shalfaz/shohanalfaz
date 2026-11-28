export const personal = {
  name: "Shohan Hossain Alfaz",
  initials: "SHA",
  role: "Junior Software Engineer",
  summary: "Aspiring Software Engineer with hands-on experience building responsive web applications and e-commerce platforms using React.js, Next.js, and TypeScript. Passionate about creating impactful digital solutions and contributing to innovative development teams.",
  location: "Dhaka, Bangladesh",
  email: "sh.alfaz.dev@gmail.com",
  cvDownloadUrl: "/Shohan_Hossain_Alfaz_CV.pdf?v=2",
  links: {
    portfolio: "https://shohanalfaz.vercel.app/",
    linkedin: "https://www.linkedin.com/in/shohan-hossain-alfaz-2bb5a8449",
    github: "https://github.com/shalfaz",
  },
} as const;

export const navigation = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Skills", href: "/skills" },
  { label: "Projects", href: "/projects" },
  { label: "Certificates", href: "/certificates" },
  { label: "Testimonials", href: "/testimonials" },
  { label: "Contact", href: "/contact" },
] as const;

export const skillGroups = [
  { name: "Frontend", skills: ["HTML5", "CSS3", "JavaScript", "React.js", "TypeScript", "Tailwind CSS"] },
  { name: "Backend & Database", skills: ["Next.js", "Node.js", "Express.js", "MongoDB", "REST APIs", "Supabase", "Firebase Auth", "JWT"] },
  { name: "Tools", skills: ["Git", "GitHub", "WordPress", "Figma"] },
] as const;

type PortfolioProject = {
  name: string;
  category: string;
  title: string;
  description: string;
  technologies: string[];
  image: string;
  liveUrl: string;
  githubUrl: string;
};

export const projects: PortfolioProject[] = [
  {
    name: "KoriKhata",
    category: "SAAS",
    title: "Multi-Tenant Financial Ledger & Expense SaaS",
    description:
      "Multi-tenant BDT financial ledger enforcing strict tenant isolation, a 5-tier RBAC hierarchy, and a maker-checker voucher approval pipeline with automated receipt compression.",
    technologies: ["Next.js 16", "TypeScript", "MongoDB", "NextAuth.js", "Cloudinary", "Tailwind CSS"],
    image: "/korikhata_web.png",
    liveUrl: "https://korikhata.vercel.app",
    githubUrl: "https://github.com/shalfaz/korikhata",
  },
  {
    name: "TaskAnt",
    category: "MARKETPLACE",
    title: "Local Task & Delivery Assistance Platform",
    description:
      "Community-driven task and delivery marketplace across 8 service categories featuring peer-to-peer bidding, hybrid Firebase OAuth + HTTP-only JWT auth, and a bilingual Gemini AI support widget.",
    technologies: ["Next.js", "TypeScript", "MongoDB", "Firebase", "Gemini API", "Tailwind CSS"],
    image: "/taskant_web.png",
    liveUrl: "https://taskant.vercel.app",
    githubUrl: "https://github.com/shalfaz/taskant",
  },
  {
    name: "Shilpalay",
    category: "E-COMMERCE",
    title: "Fashion & Heritage E-commerce Platform",
    description:
      "Full-stack fashion and heritage e-commerce platform featuring synchronized Light theme persistence, dynamic product filtering, persistent cart workflows, and secure checkout.",
    technologies: ["Next.js", "JavaScript", "MongoDB", "NextAuth.js", "Cloudinary", "Tailwind CSS"],
    image: "/shilpalay_web.png",
    liveUrl: "https://shilpalay.vercel.app",
    githubUrl: "https://github.com/shalfaz/shilpalay",
  },
  {
    name: "Looklify",
    category: "E-COMMERCE",
    title: "Cosmetics E-commerce Platform",
    description:
      "Cosmetics e-commerce platform engineered with unified UI components, responsive product grids, category-based discovery, RESTful APIs, and streamlined payment integration.",
    technologies: ["Next.js", "JavaScript", "MongoDB", "NextAuth.js", "Cloudinary", "Tailwind CSS"],
    image: "/looklify_web.png",
    liveUrl: "https://looklify.vercel.app",
    githubUrl: "https://github.com/shalfaz/looklify",
  },
  {
    name: "One World Hands",
    category: "SOCIAL IMPACT",
    title: "NGO & Donation Platform",
    description:
      "NGO and donation management platform supporting dynamic fundraising campaigns, bilingual (Bangla/English) UI support, and separate role-based dashboards for Admins and Volunteers.",
    technologies: ["Next.js", "TypeScript", "MongoDB", "NextAuth.js", "Tailwind CSS"],
    image: "/oneworldhans_web.png",
    liveUrl: "https://one-world-hands.vercel.app",
    githubUrl: "https://github.com/shalfaz/one-world-hands",
  },
  {
    name: "Kotodur",
    category: "URBAN TRANSIT",
    title: "Urban Transit & Bus Tracking Web App",
    description:
      "Urban transit and bus-tracking web application built to simplify daily public commute navigation with clean route discovery and responsive layouts.",
    technologies: ["Next.js", "TypeScript", "Tailwind CSS"],
    image: "/Kotodur_web.png",
    liveUrl: "https://kotodur.vercel.app",
    githubUrl: "https://github.com/shalfaz/kotodur",
  },
];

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
    role: "Junior Software Engineer",
    company: "Elitebanga Group",
    project: "Software Engineering",
    period: "March 2026 – Present",
    startDate: "2026-03",
    detail: "Architecting and maintaining multi-tenant SaaS platforms (KoriKhata) and full-stack e-commerce applications (Shilpalay, Looklify) with role-based access control, REST APIs, and responsive UI systems.",
    technologies: ["Next.js", "TypeScript", "MongoDB", "NextAuth.js", "Tailwind CSS"],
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
