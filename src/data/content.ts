import type { LucideIcon } from "lucide-react";
import {
  Server,
  Sparkles,
  Boxes,
  Database,
  CreditCard,
  Cloud,
  Workflow,
  MonitorSmartphone,
} from "lucide-react";

/**
 * ───────────────────────────────────────────────────────────────────────────
 *  SINGLE SOURCE OF TRUTH
 *  Edit your name, copy, stats, skills, experience, projects and contact info
 *  here. Nothing below needs markup changes — the UI reads from these objects.
 * ───────────────────────────────────────────────────────────────────────────
 */

export const site = {
  name: "Qasim Zakeer",
  role: "Senior Full Stack Developer & AI Integration Specialist",
  tagline:
    "Building scalable, production-grade web products with PHP/Laravel, React, and LLM-powered AI features.",
  availability: "Open to remote roles",
  // Used for <title>, meta description and Open Graph tags.
  url: "https://qasimzakeer.com",
  description:
    "Qasim Zakeer — Senior Full Stack Developer & AI Integration Specialist. 7+ years building production-grade web apps with PHP/Laravel, React, and LLM/AI integrations (OpenAI, Claude).",
  // Drop a CV file in /public and point this at it (e.g. "/qasim-zakeer-cv.pdf").
  cvUrl: "/Qasim_Zakeer_CV_2026.pdf",
  // Optional hero background image. Drop a file in /public (e.g. "/hero-bg.jpg")
  // and set the path here — it renders behind the animated gradient with a
  // readable dark overlay. Leave as "" to use the pure animated gradient.
  heroImage: "",
} as const;

export const nav = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
] as const;

export type Stat = { value: number; suffix: string; label: string; text?: string };

/**
 * Count-up metrics. `value` animates from 0; `text` (optional) renders instead
 * of a number for non-numeric stats like "AI-First".
 */
export const stats: Stat[] = [
  { value: 7, suffix: "+", label: "Years Experience" },
  { value: 100, suffix: "+", label: "Happy Clients" },
  { value: 15, suffix: "+", label: "Products Shipped" },
  { value: 0, suffix: "", label: "LLM Integration", text: "AI-First" },
];

export const about = {
  paragraph:
    "Senior Full Stack Developer and AI Integration Specialist with 7+ years building scalable, production-grade web applications for product companies. Deep expertise in PHP backends (Laravel, CodeIgniter) with a strong command of React. Hands-on experience integrating LLM/AI tools — OpenAI (ChatGPT) and Claude (Anthropic) — into real products, including an AI-powered receptionist using text-to-speech automation. Adept at GoHighLevel (GHL) integrations, AWS cloud infrastructure, and shipping well-engineered products that solve real user problems.",
  highlights: [
    {
      icon: Server,
      title: "Backend Engineering",
      text: "Robust PHP/Laravel & CodeIgniter backends, secure REST APIs, and databases tuned for scale.",
    },
    {
      icon: Sparkles,
      title: "AI / LLM Integration",
      text: "Production LLM features with OpenAI & Claude — including a TTS-powered AI receptionist.",
    },
    {
      icon: Boxes,
      title: "Full-Stack Product Delivery",
      text: "End-to-end delivery from data model to React UI on AWS — products that ship and scale.",
    },
  ] satisfies { icon: LucideIcon; title: string; text: string }[],
  education: {
    degree: "BSc in Computer Science (BSCS)",
    school: "Federal Urdu University of Arts, Science & Technology, Islamabad",
    period: "2015 – 2019",
    languages: "English (Fluent) · Urdu (Native)",
  },
};

export type SkillGroup = { icon: LucideIcon; title: string; items: string[] };

export const skillGroups: SkillGroup[] = [
  {
    icon: Server,
    title: "Backend",
    items: ["PHP", "Laravel", "CodeIgniter", "RESTful API Design"],
  },
  {
    icon: MonitorSmartphone,
    title: "Frontend",
    items: ["React", "JavaScript", "jQuery", "AJAX", "HTML5", "CSS3", "Bootstrap"],
  },
  {
    icon: Sparkles,
    title: "AI & LLM",
    items: [
      "OpenAI / ChatGPT",
      "Claude (Anthropic)",
      "Claude Code",
      "AI Text-to-Speech",
      "Prompt Engineering",
      "LLM APIs",
    ],
  },
  {
    icon: Workflow,
    title: "CRM & Platforms",
    items: ["GoHighLevel (GHL)", "Workflows", "API Integration", "Webhooks", "White-label"],
  },
  {
    icon: Database,
    title: "Databases",
    items: ["MySQL", "PostgreSQL", "AWS RDS", "Query Optimization", "Schema Design"],
  },
  {
    icon: CreditCard,
    title: "APIs & Payments",
    items: ["Stripe", "PayPal", "Twilio", "HubSpot"],
  },
  {
    icon: Cloud,
    title: "Cloud & DevOps",
    items: ["AWS (S3, Lambda, EC2, RDS)", "Docker", "Git", "cPanel", "Jira", "PHPUnit", "Agile/Scrum"],
  },
];

export type Job = {
  role: string;
  company: string;
  location: string;
  period: string;
  current?: boolean;
  bullets: string[];
};

export const experience: Job[] = [
  {
    role: "Full Stack Developer & AI Specialist",
    company: "Code Geeky",
    location: "Utah, USA (Remote)",
    period: "Nov 2025 – Present",
    current: true,
    bullets: [
      "Lead full-stack development of AI-powered web products using Laravel, React, and LLM APIs (OpenAI, Claude).",
      "Built an AI receptionist system using text-to-speech + LLM APIs to automate inbound call handling end-to-end.",
      "Integrated GoHighLevel (GHL) with custom Laravel backends for CRM workflows, contact syncing, pipelines, and webhooks.",
      "Designed scalable RESTful APIs and AI-driven features; use Claude Code & ChatGPT daily to accelerate delivery.",
    ],
  },
  {
    role: "Backend Developer",
    company: "Code Geeky (Pest Share)",
    location: "Utah, USA (Remote)",
    period: "Nov 2022 – Oct 2025",
    bullets: [
      "Architected a high-traffic multi-tenant SaaS platform (Laravel + CodeIgniter) serving thousands of US users.",
      "Engineered secure RESTful APIs with Stripe, PayPal, Twilio, HubSpot — processing thousands of transactions monthly.",
      "Implemented auth with Laravel Sanctum + JWT across all endpoints.",
      "Optimized MySQL for 30% faster response; built PHPUnit suites at 85% coverage, cutting incidents by 40%.",
      "Managed production on AWS (S3, RDS, EC2, Lambda); led code reviews and mentored juniors.",
    ],
  },
  {
    role: "Senior PHP Developer",
    company: "Zam Solution",
    location: "Islamabad, Pakistan",
    period: "Apr 2021 – Oct 2022",
    bullets: [
      "Built and maintained high-traffic Laravel & CodeIgniter apps supporting hundreds of concurrent users.",
      "Delivered secure payment integrations (Stripe, PayPal, Twilio) with JWT + Sanctum auth.",
      "Optimized MySQL schemas (−25% query time); built dashboards with JS, jQuery, Bootstrap.",
    ],
  },
  {
    role: "PHP Developer",
    company: "Essentia Technology",
    location: "Pakistan",
    period: "Jul 2020 – Apr 2021",
    bullets: [
      "Developed CodeIgniter apps and REST APIs integrated with multiple third-party services.",
      "Built dynamic front-end features with jQuery & AJAX; handled MySQL schema design, indexing, and tuning.",
    ],
  },
  {
    role: "Laravel Developer",
    company: "Peek International",
    location: "Pakistan",
    period: "Apr 2019 – Jul 2020",
    bullets: [
      "Developed Laravel apps and REST APIs for B2B clients; integrated third-party services and responsive front-ends.",
      "Implemented on-page SEO improving organic rankings; managed MySQL design and optimization.",
    ],
  },
];

export type Project = {
  name: string;
  category: "AI" | "SaaS" | "Web";
  subtitle: string;
  description: string;
  tech: string[];
  links: { label: string; href: string }[];
};

export const projects: Project[] = [
  {
    name: "Local Business Pro",
    category: "AI",
    subtitle: "AI-Powered Business Platform",
    description:
      "AI receptionist + GHL CRM platform handling inbound calls via TTS & LLMs, automating 80%+ of routine call handling.",
    tech: ["Laravel", "GoHighLevel API", "OpenAI", "Claude", "Twilio", "Text-to-Speech", "MySQL"],
    links: [{ label: "app.localbusiness.pro", href: "https://app.localbusiness.pro" }],
  },
  {
    name: "Ethereya",
    category: "AI",
    subtitle: "AI-Powered Self-Discovery Platform",
    description:
      "AI platform generating personalized blueprints from birth data across Astrology, Human Design, and Numerology.",
    tech: ["Laravel", "React", "REST APIs", "AI/LLM"],
    links: [{ label: "ethereya.com", href: "https://ethereya.com" }],
  },
  {
    name: "Pest Share",
    category: "SaaS",
    subtitle: "Multi-Tenant Pest Control SaaS",
    description:
      "High-traffic marketplace serving thousands of US users; 30% faster, 85% test coverage, 40% fewer bugs.",
    tech: ["Laravel", "CodeIgniter", "AWS", "Stripe", "PayPal", "Twilio", "HubSpot", "PHPUnit"],
    links: [{ label: "portal.pestshare.com", href: "https://portal.pestshare.com" }],
  },
  {
    name: "Thrive Pest Control",
    category: "Web",
    subtitle: "Service & Lead-Gen Site",
    description:
      "SEO-optimized multi-location site with service & location landing pages and lead-capture flows (Nashville, TN).",
    tech: ["React", "REST APIs", "AWS", "SEO"],
    links: [{ label: "thrivepestcontrol.com", href: "https://thrivepestcontrol.com" }],
  },
  {
    name: "Hot Prospector",
    category: "SaaS",
    subtitle: "Sales Prospecting Platform",
    description:
      "Sales automation & lead prospecting with Twilio SMS/voice integrations and high-volume workflow handling.",
    tech: ["Laravel", "RESTful APIs", "Twilio", "MySQL", "AWS"],
    links: [{ label: "hotprospector.com", href: "https://hotprospector.com" }],
  },
  {
    name: "Energy Rewards Platforms",
    category: "Web",
    subtitle: "Loyalty & Rewards Suite",
    description:
      "Suite of three loyalty/rewards apps with shared backend, custom rewards logic, payments, and admin dashboards.",
    tech: ["CodeIgniter", "MySQL", "REST APIs", "Stripe", "AWS"],
    links: [
      { label: "testenergyrewards.com", href: "https://testenergyrewards.com" },
      { label: "mycinchperks.com", href: "https://mycinchperks.com" },
    ],
  },
  {
    name: "MiPeople",
    category: "SaaS",
    subtitle: "HR & People Management Platform",
    description:
      "HR/workforce platform with JWT-secured REST APIs, PostgreSQL schemas, and React employee/admin portals.",
    tech: ["CodeIgniter", "PostgreSQL", "REST APIs", "JWT", "React"],
    links: [{ label: "beta.mipeople.co", href: "https://beta.mipeople.co" }],
  },
];

export const contact = {
  heading: "Let's build something great.",
  blurb:
    "Open to senior full-stack and AI engineering roles, remote across US/EU. Tell me what you're building — I'll reply quickly.",
  email: "qasim.zakeer08@gmail.com",
  phone: { display: "+92 347 5030294", href: "tel:+923475030294" },
  location: "Islamabad, Pakistan · Open to remote",
  linkedin: { display: "linkedin.com/in/qasim-zakeer", href: "https://linkedin.com/in/qasim-zakeer" },
};
