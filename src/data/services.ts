import {
  FaCartShopping,
  FaCode,
  FaGaugeHigh,
  FaGlobe,
  FaServer,
  FaUsers,
  FaWandMagicSparkles,
} from "react-icons/fa6";

export const serviceOffers = [
  {
    title: "Custom Website Development",
    description: "Build clear, responsive websites with Next.js, TypeScript, and Tailwind CSS.",
    capabilities: ["Business & Organization Sites", "Landing Pages", "Portfolio Websites"],
    proof: "The Bengal Meridian and Elitebanga Group demonstrate editorial and corporate sites.",
    icon: FaGlobe,
  },
  {
    title: "Full-Stack Web Applications",
    description: "Create Next.js applications with TypeScript, authentication, REST APIs, and MongoDB data workflows.",
    capabilities: ["User Auth & Dashboards", "Role-Based Workflows", "Payment & Data Flows"],
    proof: "TaskAnt and One World Hands pair user-facing apps with practical backend workflows.",
    icon: FaServer,
  },
  {
    title: "Next.js Development",
    description: "Develop App Router and server-rendered applications with TypeScript and performance in mind.",
    capabilities: ["SEO Optimization", "Fast Page Loads", "Scalable Architecture"],
    proof: "MergeGuard and KoriKhata demonstrate production-oriented Next.js applications.",
    icon: FaCode,
  },
  {
    title: "Automation & API Integrations",
    description: "Connect Gemini AI, webhooks, Octokit, and third-party APIs with reliable TypeScript integrations.",
    capabilities: ["Workflow Automation", "Webhook Guardrails", "Third-Party Sync"],
    proof: "MergeGuard automates PR review; TaskAnt includes a Gemini-powered support assistant.",
    icon: FaWandMagicSparkles,
  },
  {
    title: "E-Commerce Solutions",
    description: "Build Next.js storefronts with MongoDB catalogs, smooth shopping flows, and Cloudinary media.",
    capabilities: ["Product Catalogs", "Cart & Checkout", "Media Optimization"],
    proof: "Shilpalay and Looklify feature product discovery, persistent carts, and ordering.",
    icon: FaCartShopping,
  },
  {
    title: "SaaS & Dashboard Development",
    description: "Build Next.js and MongoDB dashboards with tenant-aware RBAC and approval workflows.",
    capabilities: ["Multi-Tenant Isolation", "Approval Pipelines", "Admin Controls"],
    proof: "KoriKhata and One World Hands demonstrate role-based dashboards and workflows.",
    icon: FaUsers,
  },
  {
    title: "SEO & Performance",
    description: "Use Next.js and TypeScript to build responsive interfaces with clean architecture and performance in mind.",
    capabilities: ["Core Web Vitals", "Clean Semantics", "Mobile Readiness"],
    proof: "The Bengal Meridian and Kotodur showcase responsive web experiences for distinct user journeys.",
    icon: FaGaugeHigh,
  },
] as const;
