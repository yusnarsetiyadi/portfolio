import type { Metadata } from "next";
import { FaArrowRight, FaExternalLinkAlt } from "react-icons/fa";
import Reveal from "../components/Reveal";
import SectionHeading from "../components/SectionHeading";
import JsonLd from "../components/JsonLd";
import { SITE } from "../lib/site";
import { PROJECTS } from "../lib/data";

export const metadata: Metadata = {
  title: "Projects",
  description: `A selection of backend, fullstack, and tooling projects by ${SITE.author.name} — Golang APIs, PHP platforms, Next.js dashboards, and the ILY Code studio work.`,
  alternates: { canonical: "/projects" },
  openGraph: {
    title: `Projects · ${SITE.name}`,
    description: `Backend, fullstack, and tooling projects shipped by ${SITE.author.name}.`,
    url: "/projects",
    type: "website",
  },
};

export default function ProjectsPage() {
  const itemListLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: `Projects by ${SITE.author.name}`,
    itemListElement: PROJECTS.map((p, i) => ({
      "@type": "ListItem",
      position: i + 1,
      item: {
        "@type": "CreativeWork",
        name: p.title,
        description: p.description,
        url: p.links[0]?.href ?? SITE.url,
        keywords: p.stack.join(", "),
      },
    })),
  };

  return (
    <>
      <JsonLd data={itemListLd} />

      <section className="container-page py-20 sm:py-24">
        <Reveal>
          <span className="chip chip-accent font-mono uppercase tracking-wider">
            Projects
          </span>
        </Reveal>
        <Reveal delay={0.05}>
          <h1 className="mt-5 text-4xl font-semibold tracking-tight sm:text-5xl text-balance">
            Things I’ve built —{" "}
            <span className="accent-gradient">backends, platforms, tools</span>.
          </h1>
        </Reveal>
        <Reveal delay={0.1}>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted">
            A mix of capstone projects, production services, and side
            experiments. Most live on{" "}
            <a
              href={SITE.socials.github}
              target="_blank"
              rel="noreferrer noopener"
              className="text-accent underline-offset-4 hover:underline"
            >
              GitHub
            </a>
            ; client work and studio deliverables are showcased on the{" "}
            <a
              href={SITE.socials.projects}
              target="_blank"
              rel="noreferrer noopener"
              className="text-accent underline-offset-4 hover:underline"
            >
              ILY Code project page
            </a>
            .
          </p>
        </Reveal>
      </section>

      <section className="container-page pb-24">
        <ul className="grid gap-6 md:grid-cols-2">
          {PROJECTS.map((p, i) => (
            <Reveal
              as="li"
              key={p.slug}
              delay={0.04 * i}
              className="card-surface flex flex-col p-6"
            >
              <div className="flex items-center justify-between text-xs">
                <span className="chip chip-accent">{p.category}</span>
                {p.year ? (
                  <span className="font-mono text-muted">{p.year}</span>
                ) : null}
              </div>
              <h2 className="mt-4 text-xl font-semibold text-foreground">
                {p.title}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                {p.description}
              </p>
              <ul className="mt-4 flex flex-wrap gap-2">
                {p.stack.map((s) => (
                  <li key={s} className="chip font-mono">
                    {s}
                  </li>
                ))}
              </ul>
              <div className="mt-auto flex flex-wrap gap-3 pt-6">
                {p.links.map((l) => (
                  <a
                    key={l.href}
                    href={l.href}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="inline-flex items-center gap-2 text-sm font-medium text-accent hover:underline"
                  >
                    {l.label}
                    <FaExternalLinkAlt aria-hidden className="h-3 w-3" />
                  </a>
                ))}
              </div>
            </Reveal>
          ))}
        </ul>

        <Reveal className="mt-16">
          <div className="card-surface flex flex-col items-start gap-4 p-8 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="text-xl font-semibold text-foreground">
                Want to see more?
              </h2>
              <p className="mt-1 max-w-lg text-sm text-muted">
                47+ public repositories on GitHub, plus client work archived on
                the ILY Code project gallery.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <a
                href={SITE.socials.github}
                target="_blank"
                rel="noreferrer noopener"
                className="inline-flex h-11 items-center gap-2 rounded-full bg-accent px-5 text-sm font-semibold text-background hover:bg-accent-strong"
              >
                Browse GitHub
                <FaArrowRight aria-hidden className="h-3.5 w-3.5" />
              </a>
              <a
                href={SITE.socials.projects}
                target="_blank"
                rel="noreferrer noopener"
                className="inline-flex h-11 items-center gap-2 rounded-full border border-border px-5 text-sm font-medium hover:border-accent/40 hover:text-accent"
              >
                ILY Code gallery
              </a>
            </div>
          </div>
        </Reveal>
      </section>
    </>
  );
}
