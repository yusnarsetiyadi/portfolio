import type { Metadata } from "next";
import Link from "next/link";
import { FaAward, FaGraduationCap, FaBriefcase } from "react-icons/fa";
import Reveal from "../components/Reveal";
import SectionHeading from "../components/SectionHeading";
import JsonLd from "../components/JsonLd";
import { SITE } from "../lib/site";
import {
  ACHIEVEMENTS,
  CERTIFICATIONS,
  EDUCATION,
  EXPERIENCES,
  ILY_SERVICES,
  SKILLS,
  type Skill,
} from "../lib/data";

export const metadata: Metadata = {
  title: "About",
  description: `About ${SITE.author.name} — Backend Engineer and Pamulang University Informatics Engineering graduate (S.Kom., 2025, Cum Laude; GPA 3.65/4.00). Founder of ILY Code.`,
  alternates: { canonical: "/about" },
  openGraph: {
    title: `About · ${SITE.name}`,
    description: `Profile, work experience, education, and certifications of ${SITE.author.name}, a Cum Laude Informatics Engineering graduate.`,
    url: "/about",
    type: "profile",
  },
};

const SKILL_CATEGORIES: Skill["category"][] = [
  "Language",
  "Framework",
  "Database",
  "Tooling",
  "Cloud",
];

export default function AboutPage() {
  const aboutLd = {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    name: `About ${SITE.author.name}`,
    url: `${SITE.url}/about`,
    mainEntity: {
      "@type": "Person",
      name: SITE.author.name,
      jobTitle: SITE.author.jobTitle,
      worksFor: { "@type": "Organization", name: "PT. Code Development Indonesia" },
      alumniOf: [
        { "@type": "EducationalOrganization", name: "Alterra Academy" },
        { "@type": "CollegeOrUniversity", name: "Pamulang University" },
      ],
      hasCredential: CERTIFICATIONS.map((c) => ({
        "@type": "EducationalOccupationalCredential",
        name: c.name,
        recognizedBy: { "@type": "Organization", name: c.issuer },
        dateCreated: c.year,
      })),
    },
  };

  return (
    <>
      <JsonLd data={aboutLd} />

      {/* Intro */}
      <section className="container-page py-20 sm:py-24">
        <Reveal>
          <span className="chip chip-accent font-mono uppercase tracking-wider">
            About
          </span>
        </Reveal>
        <Reveal delay={0.05}>
          <h1 className="mt-5 text-4xl font-semibold tracking-tight sm:text-5xl text-balance">
            Backend engineer with a strong opinion on{" "}
            <span className="accent-gradient">code quality</span>.
          </h1>
        </Reveal>
        <Reveal delay={0.1}>
          <div className="mt-6 max-w-3xl space-y-4 text-base leading-relaxed text-muted">
            <p>
              I’m a Backend Engineer focused on{" "}
              <span className="text-foreground">Golang</span> and{" "}
              <span className="text-foreground">JavaScript</span>, with hands-on
              experience in PostgreSQL and MongoDB. I write client-side code in
              Java and JavaScript when needed, and I’m comfortable jumping into
              Dart, Python, or Flutter for the right project.
            </p>
            <p>
              I care a lot about{" "}
              <span className="text-foreground">developer experience</span>,{" "}
              <span className="text-foreground">architecture</span>, and{" "}
              <span className="text-foreground">code quality</span> — every
              project I ship aims for a minimum unit test coverage of 80%. I
              enjoy turning algorithmic problems into clean RESTful APIs,
              wrestling with relational models, and integrating third-party
              services like Midtrans and Google OAuth.
            </p>
            <p>
              Right now I’m sharpening my craft at{" "}
              <span className="text-foreground">
                PT. Code Development Indonesia
              </span>{" "}
              and building{" "}
              <Link
                href="#startup"
                className="text-accent underline-offset-4 hover:underline"
              >
                ILY Code
              </Link>{" "}
              — a studio that turns student, creator, and business ideas into
              shipped digital products.
            </p>
          </div>
        </Reveal>
      </section>

      {/* Skills */}
      <section className="border-t border-border bg-card/40">
        <div className="container-page py-20">
          <SectionHeading
            eyebrow="Toolbox"
            title="Tech I use day to day"
            description="From algorithms and clean architecture to deployment on AWS and GCP."
          />
          <div className="space-y-8">
            {SKILL_CATEGORIES.map((cat) => {
              const items = SKILLS.filter((s) => s.category === cat);
              return (
                <Reveal key={cat}>
                  <h3 className="font-mono text-xs uppercase tracking-wider text-muted">
                    {cat}s
                  </h3>
                  <ul className="mt-3 flex flex-wrap gap-2">
                    {items.map(({ name, icon: Icon }) => (
                      <li key={name} className="chip">
                        <Icon aria-hidden className="h-3.5 w-3.5 text-accent" />
                        {name}
                      </li>
                    ))}
                  </ul>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Experience */}
      <section className="container-page py-20">
        <SectionHeading
          eyebrow="Career"
          title="Experience"
          description="Roles where I’ve shipped, maintained, and learned the most."
        />
        <ol className="relative space-y-8 border-l border-border pl-6">
          {EXPERIENCES.map((exp, i) => (
            <Reveal as="li" key={exp.company} delay={0.05 * i}>
              <span
                className="absolute -left-[7px] mt-1 grid h-3 w-3 place-items-center rounded-full border border-accent/40 bg-background"
                aria-hidden
              >
                <span className="h-1.5 w-1.5 rounded-full bg-accent" />
              </span>
              <div className="card-surface p-6">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="text-lg font-semibold text-foreground inline-flex items-center gap-2">
                    <FaBriefcase
                      aria-hidden
                      className="h-4 w-4 text-accent"
                    />
                    {exp.role}
                  </h3>
                  <span className="font-mono text-xs text-muted">
                    {exp.start} — {exp.end}
                  </span>
                </div>
                <p className="mt-1 text-sm text-muted">
                  {exp.company}
                  {exp.location ? ` · ${exp.location}` : ""}
                </p>
                <ul className="mt-4 space-y-2 text-sm leading-relaxed text-muted">
                  {exp.bullets.map((b) => (
                    <li key={b} className="flex gap-2">
                      <span
                        className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent"
                        aria-hidden
                      />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </ol>
      </section>

      {/* Startup */}
      <section
        id="startup"
        className="border-t border-border bg-gradient-to-b from-card/20 to-transparent"
      >
        <div className="container-page py-20">
          <SectionHeading
            eyebrow="Founder"
            title="What I’m building at ILY Code"
            description="ILY Code is my studio — three brands, one mission: turn smiles into code."
          />
          <ul className="grid gap-5 md:grid-cols-3">
            {ILY_SERVICES.map((s, i) => (
              <Reveal
                as="li"
                key={s.name}
                delay={0.05 * i}
                className="card-surface flex flex-col p-6"
              >
                <h3 className="text-xl font-semibold text-foreground">
                  {s.name}
                </h3>
                <span className="mt-1 font-mono text-xs uppercase tracking-wider text-accent">
                  {s.tagline}
                </span>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-muted">
                  {s.description}
                </p>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* Education + Certifications + Achievements */}
      <section className="container-page py-20">
        <div className="grid gap-12 lg:grid-cols-2">
          <div>
            <SectionHeading
              eyebrow="Education"
              title="Where I learned the craft"
            />
            <ol className="space-y-5">
              {EDUCATION.map((ed, i) => (
                <Reveal as="li" key={ed.school} delay={0.05 * i} className="card-surface p-6">
                  <h3 className="inline-flex items-center gap-2 text-lg font-semibold text-foreground">
                    <FaGraduationCap
                      aria-hidden
                      className="h-4 w-4 text-accent"
                    />
                    {ed.school}
                  </h3>
                  <p className="mt-1 text-sm text-muted">
                    {ed.program}
                  </p>
                  <p className="mt-1 font-mono text-xs text-muted">
                    {ed.start} — {ed.end}
                  </p>
                  {ed.detail ? (
                    <p className="mt-3 text-sm leading-relaxed text-muted">
                      {ed.detail}
                    </p>
                  ) : null}
                </Reveal>
              ))}
            </ol>
          </div>

          <div>
            <SectionHeading
              eyebrow="Certifications"
              title="Verified credentials"
            />
            <ul className="grid gap-3 sm:grid-cols-2">
              {CERTIFICATIONS.map((c, i) => (
                <Reveal as="li" key={c.name} delay={0.03 * i} className="card-surface p-4">
                  <h3 className="text-sm font-medium text-foreground">
                    {c.name}
                  </h3>
                  <p className="mt-1 font-mono text-xs text-muted">
                    {c.issuer} · {c.year}
                  </p>
                </Reveal>
              ))}
            </ul>

            <div className="mt-10">
              <SectionHeading eyebrow="Achievement" title="Recognition" />
              <ul className="space-y-3">
                {ACHIEVEMENTS.map((a, i) => (
                  <Reveal
                    as="li"
                    key={a.title}
                    delay={0.05 * i}
                    className="card-surface flex items-start gap-3 p-4"
                  >
                    <FaAward
                      aria-hidden
                      className="mt-1 h-4 w-4 text-accent"
                    />
                    <div>
                      <p className="text-sm font-medium text-foreground">
                        {a.title}
                      </p>
                      <p className="mt-1 font-mono text-xs text-muted">
                        {a.issuer} · {a.year}
                      </p>
                    </div>
                  </Reveal>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
