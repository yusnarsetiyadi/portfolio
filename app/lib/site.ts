export const SITE = {
  name: "Yusnar Setiyadi",
  shortName: "Yusnar",
  title: "Yusnar Setiyadi — Backend Engineer (Golang & JavaScript) | Founder ILY Code",
  description:
    "Yusnar Setiyadi is a Backend Engineer specializing in Golang, JavaScript, and PostgreSQL. Founder of ILY Code — building digital solutions for students, creators, and businesses across Indonesia.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://yusnarsetiyadi.my.id",
  locale: "en_US",
  alternateLocales: ["id_ID"],
  author: {
    name: "Yusnar Setiyadi",
    email: "yusnarsetiyadi150403@gmail.com",
    phone: "+62 813-9844-7822",
    location: "Tangerang, Indonesia",
    jobTitle: "Backend Engineer",
    headline: "Backend Engineer · Founder of ILY Code",
  },
  socials: {
    github: "https://github.com/yusnarsetiyadi",
    linkedin: "https://www.linkedin.com/in/yusnar-setiyadi-82b079252",
    company: "https://www.ilycode.my.id",
    projects: "https://www.ilycode.my.id/proyek",
  },
  keywords: [
    "Yusnar Setiyadi",
    "Yusnar",
    "Backend Engineer Indonesia",
    "Golang Developer",
    "PHP Developer",
    "Software Engineer Tangerang",
    "ILY Code",
    "ilyproject",
    "ilyschool",
    "ilycorp",
    "Echo Framework",
    "Gorm.io",
    "PostgreSQL",
    "REST API",
    "Clean Architecture",
    "Software Engineer Indonesia",
  ],
} as const;

export type Site = typeof SITE;
