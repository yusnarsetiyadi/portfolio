import type { IconType } from "react-icons";
import {
  SiGo,
  SiPhp,
  SiJavascript,
  SiTypescript,
  SiPython,
  SiDart,
  SiFlutter,
  SiReact,
  SiNextdotjs,
  SiTailwindcss,
  SiPostgresql,
  SiMongodb,
  SiMysql,
  SiDocker,
  SiGooglecloud,
  SiCodeigniter,
  SiPostman,
  SiSwagger,
  SiGitlab,
  SiGithub,
} from "react-icons/si";
import { FaJava, FaDatabase, FaAws } from "react-icons/fa";

export type Skill = {
  name: string;
  icon: IconType;
  category: "Language" | "Framework" | "Database" | "Tooling" | "Cloud";
};

export const SKILLS: Skill[] = [
  { name: "Golang", icon: SiGo, category: "Language" },
  { name: "PHP", icon: SiPhp, category: "Language" },
  { name: "Java", icon: FaJava, category: "Language" },
  { name: "JavaScript", icon: SiJavascript, category: "Language" },
  { name: "TypeScript", icon: SiTypescript, category: "Language" },
  { name: "Dart", icon: SiDart, category: "Language" },
  { name: "Python", icon: SiPython, category: "Language" },
  { name: "SQL", icon: FaDatabase, category: "Language" },

  { name: "Echo", icon: SiGo, category: "Framework" },
  { name: "Gorm.io", icon: SiGo, category: "Framework" },
  { name: "CodeIgniter", icon: SiCodeigniter, category: "Framework" },
  { name: "Flutter", icon: SiFlutter, category: "Framework" },
  { name: "React", icon: SiReact, category: "Framework" },
  { name: "Next.js", icon: SiNextdotjs, category: "Framework" },
  { name: "TailwindCSS", icon: SiTailwindcss, category: "Framework" },

  { name: "PostgreSQL", icon: SiPostgresql, category: "Database" },
  { name: "MongoDB", icon: SiMongodb, category: "Database" },
  { name: "MySQL", icon: SiMysql, category: "Database" },

  { name: "Docker", icon: SiDocker, category: "Tooling" },
  { name: "Postman", icon: SiPostman, category: "Tooling" },
  { name: "Swagger", icon: SiSwagger, category: "Tooling" },
  { name: "GitHub", icon: SiGithub, category: "Tooling" },
  { name: "GitLab", icon: SiGitlab, category: "Tooling" },

  { name: "AWS", icon: FaAws, category: "Cloud" },
  { name: "Google Cloud", icon: SiGooglecloud, category: "Cloud" },
];

export type Experience = {
  company: string;
  role: string;
  start: string;
  end: string;
  location?: string;
  bullets: string[];
};

export const EXPERIENCES: Experience[] = [
  {
    company: "PT. Code Development Indonesia",
    role: "Backend Engineer · Golang Maintenance",
    start: "Feb 2023",
    end: "Present",
    location: "Indonesia · Hybrid",
    bullets: [
      "Develop and maintain production backend services in Golang, collaborating with Flutter and ReactJS frontends.",
      "Run routine maintenance for web & mobile apps — triage client reports, write maintenance reports, and ship dynamic fixes against live bugs.",
      "Adopt new tooling (GitLab artifacts, pentest workflows, AI-assisted development) to lift code quality and team velocity across every project under maintenance.",
    ],
  },
  {
    company: "ILY Code",
    role: "Founder · Lead Engineer",
    start: "2024",
    end: "Present",
    location: "Tangerang, Indonesia",
    bullets: [
      "Founded ILY Code — a small studio shipping web, mobile, and ML projects under three brands: IlyProject, IlySchool, and IlyCorp.",
      "Lead full delivery from discovery to deploy: architecture, backend, frontend, infra, and post-launch maintenance.",
      "Built IlySchool into 50+ partnered educational institutions on the affordable Rp100k/year school website plan.",
    ],
  },
];

export type Project = {
  slug: string;
  title: string;
  blurb: string;
  description: string;
  stack: string[];
  links: { label: string; href: string }[];
  highlight?: boolean;
  year?: string;
  category: "Backend" | "Fullstack" | "Mobile" | "Tooling" | "Startup";
};

export const PROJECTS: Project[] = [
  {
    slug: "selarashomeid-erp",
    title: "SelarasHomeId — Web & Mobile ERP",
    blurb:
      "Pamulang University capstone built by a three-person team for PT Jangkau Realty Indonesia.",
    description:
      "Built as a three-person capstone team, SelarasHomeId brings project and task workflows together with customer and marketing dashboards in a web and mobile platform. It includes task boards, notifications, administrative data management, and dashboard exports, with a Go backend, React web app, and Flutter mobile app.",
    stack: [
      "Golang",
      "React",
      "Flutter",
      "ERP",
      "Task Management",
      "Analytics",
    ],
    links: [
      { label: "Project site", href: "https://selarashome.my.id" },
    ],
    highlight: true,
    year: "2025",
    category: "Fullstack",
  },
  {
    slug: "eo-bozz",
    title: "EO-Bozz — Event Organizer Marketplace",
    blurb:
      "Backend for an Event Organizer marketplace connecting customers with vendors.",
    description:
      "RESTful API built with Echo and Gorm.io on MySQL. Integrated Midtrans as payment gateway and Google OAuth for sign-in. Deployed on Google Cloud with CI/CD via GitHub Actions. Capstone project from Alterra Academy.",
    stack: [
      "Golang",
      "Echo",
      "Gorm.io",
      "MySQL",
      "Midtrans",
      "Google OAuth",
      "GCP",
      "Docker",
    ],
    links: [
      { label: "Source", href: "https://github.com/yusnarsetiyadi" },
    ],
    highlight: true,
    year: "2023",
    category: "Backend",
  },
  {
    slug: "airbnb-clone",
    title: "Airbnb Clone — Lodging Marketplace API",
    blurb:
      "Cloned Airbnb's core flows — bookings, account management, feedback, and host-side marketing.",
    description:
      "Production-grade Echo + Gorm backend with MySQL, deployed on AWS via Docker and CI/CD. Implements full booking lifecycle and hoster role for property owners.",
    stack: ["Golang", "Echo", "Gorm.io", "MySQL", "AWS", "Docker", "CI/CD"],
    links: [
      { label: "Source", href: "https://github.com/yusnarsetiyadi" },
    ],
    highlight: true,
    year: "2023",
    category: "Backend",
  },
  {
    slug: "codeid-mini-project",
    title: "CodeId Mini Project",
    blurb:
      "Monolithic Golang service shipped during PT. Code Development Indonesia onboarding.",
    description:
      "Monolithic architecture on PostgreSQL with Seq logger for observability. Built to standardize maintenance patterns across the team.",
    stack: ["Golang", "PostgreSQL", "Seq Logger", "Monolith"],
    links: [
      { label: "Source", href: "https://github.com/yusnarsetiyadi" },
    ],
    year: "2023",
    category: "Backend",
  },
  {
    slug: "immersive-dashboard",
    title: "Immersive Dashboard",
    blurb:
      "Student management system API for Alterra's immersive bootcamp program.",
    description:
      "Multi-tenant student tracking with role-based access. Clean architecture with full unit test coverage targeting 80%+.",
    stack: ["Golang", "Echo", "Gorm.io", "MySQL", "Clean Architecture"],
    links: [
      { label: "Source", href: "https://github.com/yusnarsetiyadi" },
    ],
    year: "2023",
    category: "Backend",
  },
  {
    slug: "omailer",
    title: "omailer — Mail Worker",
    blurb:
      "Lightweight Go mailer service for transactional and bulk email queues.",
    description:
      "Concurrent worker design built in Golang, focused on reliability and throughput for downstream apps that need email delivery.",
    stack: ["Golang", "Queue", "SMTP"],
    links: [
      {
        label: "Source",
        href: "https://github.com/yusnarsetiyadi/omailer",
      },
    ],
    year: "2026",
    category: "Backend",
  },
  {
    slug: "web-monitoring-mesin",
    title: "Web Monitoring Mesin",
    blurb:
      "Realtime machine monitoring dashboard for factory floor operations.",
    description:
      "TypeScript fullstack app surfacing machine telemetry through dashboards and alerts. Built with Next.js and a Tailwind-based design system.",
    stack: ["TypeScript", "Next.js", "TailwindCSS", "Realtime"],
    links: [
      {
        label: "Source",
        href: "https://github.com/yusnarsetiyadi/web-monitoring-mesin",
      },
    ],
    year: "2026",
    category: "Fullstack",
  },
  {
    slug: "web-tracer-study",
    title: "Tracer Study Platform",
    blurb:
      "Alumni tracking platform for educational institutions.",
    description:
      "PHP-based platform helping schools and universities track alumni outcomes — employment, further study, salary distribution — with admin reporting.",
    stack: ["PHP", "MySQL", "Bootstrap"],
    links: [
      {
        label: "Source",
        href: "https://github.com/yusnarsetiyadi/web-tracer-study",
      },
    ],
    year: "2026",
    category: "Fullstack",
  },
  {
    slug: "web-project-cuti",
    title: "Leave Management System",
    blurb:
      "HR leave application platform with multi-level approval.",
    description:
      "Web app for employees to file leave requests and managers to approve through a configurable workflow. Includes audit trail and balance tracking.",
    stack: ["JavaScript", "Node.js", "MySQL"],
    links: [
      {
        label: "Source",
        href: "https://github.com/yusnarsetiyadi/web-project-cuti",
      },
    ],
    year: "2026",
    category: "Fullstack",
  },
  {
    slug: "web-project-ponpes",
    title: "Pondok Pesantren Management",
    blurb:
      "School information system for Indonesian Islamic boarding schools.",
    description:
      "PHP CMS tailored for pondok pesantren — santri data, kelas, pembayaran, and parent-facing portal. Built to be lightweight enough to run on shared hosting.",
    stack: ["PHP", "MySQL", "CodeIgniter"],
    links: [
      {
        label: "Source",
        href: "https://github.com/yusnarsetiyadi/web-project-ponpes",
      },
    ],
    year: "2026",
    category: "Fullstack",
  },
  {
    slug: "layer8-encryption",
    title: "Layer8 E2E Symmetric Encryption Protocol",
    blurb:
      "End-to-end symmetric encryption protocol (v5) for client–server channels.",
    description:
      "Research-grade JavaScript implementation of a layered symmetric encryption protocol — designed for safe payload transport above HTTPS.",
    stack: ["JavaScript", "Cryptography", "Protocol Design"],
    links: [
      {
        label: "Source",
        href: "https://github.com/yusnarsetiyadi/Layer8-E2E-SymmetricEncriptionProtocol-v5",
      },
    ],
    year: "2026",
    category: "Tooling",
  },
];

export type Service = {
  name: string;
  tagline: string;
  description: string;
  href: string;
};

export const ILY_SERVICES: Service[] = [
  {
    name: "IlyProject",
    tagline: "Mentor or build — your choice.",
    description:
      "Development partnership for students, creators, and businesses. Two modes: mentoring (we guide while you code) or full development (we build while you learn the logic). Covers web, mobile Flutter, desktop, and machine learning.",
    href: "https://www.ilycode.my.id",
  },
  {
    name: "IlySchool",
    tagline: "School websites that just work.",
    description:
      "Affordable school website solution at Rp100.000/year. Trusted by 50+ educational institutions. Custom templates, mobile-responsive, easy admin panel, domain and hosting included.",
    href: "https://www.ilycode.my.id",
  },
  {
    name: "IlyCorp",
    tagline: "Company profiles, done right.",
    description:
      "Custom company profile websites for businesses that want a digital presence without the hassle. Responsive design, free SSL, maintenance, and full SEO included with transparent pricing.",
    href: "https://www.ilycode.my.id",
  },
];

export type Certification = {
  name: string;
  issuer: string;
  year: string;
};

export const CERTIFICATIONS: Certification[] = [
  { name: "SQL Basic", issuer: "HackerRank", year: "2023" },
  { name: "SQL Intermediate", issuer: "HackerRank", year: "2023" },
  { name: "SQL Advanced", issuer: "HackerRank", year: "2023" },
  { name: "Go Basic", issuer: "HackerRank", year: "2024" },
  { name: "JavaScript Basic", issuer: "HackerRank", year: "2024" },
  { name: "Problem Solving Basic", issuer: "HackerRank", year: "2024" },
  { name: "React Basic", issuer: "HackerRank", year: "2024" },
  { name: "Rest API Intermediate", issuer: "HackerRank", year: "2024" },
  { name: "Junior Network Administrator", issuer: "BNSP", year: "2021" },
  { name: "Network Administrator", issuer: "BNSP", year: "2024" },
  { name: "Practical Office Advanced", issuer: "BNSP", year: "2022" },
];

export type Education = {
  school: string;
  program: string;
  start: string;
  end: string;
  detail?: string;
};

export const EDUCATION: Education[] = [
  {
    school: "Pamulang University",
    program: "Bachelor of Computer Science (S.Kom.), Informatics Engineering",
    start: "Aug 2021",
    end: "Jul 2025",
    detail:
      "Graduated Cum Laude (GPA 3.65/4.00) on 18 July 2025. Co-built SelarasHomeId, a web and mobile ERP for PT Jangkau Realty Indonesia using Go, React, and Flutter in a 3-person team.",
  },
  {
    school: "Alterra Academy",
    program: "Backend Engineering Immersive Program",
    start: "Oct 2022",
    end: "Jan 2023",
    detail:
      "3-month, 60–70 hr/week intensive — Golang, Echo, Gorm.io, MySQL, Docker, CI/CD, AWS, GCP, OAuth, Midtrans, Open API.",
  },
];

export const ACHIEVEMENTS = [
  {
    title: "2nd Place — IT Network System Administrator Competition",
    issuer: "MKKS SMK Tangerang Regency",
    year: "2021",
  },
];
