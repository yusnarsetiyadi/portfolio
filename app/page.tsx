import Link from "next/link";
import { FaGithub, FaLinkedin, FaArrowRight } from "react-icons/fa";
import { HiOutlineMail } from "react-icons/hi";
import Reveal from "./components/Reveal";
import SectionHeading from "./components/SectionHeading";
import JsonLd from "./components/JsonLd";
import { SITE } from "./lib/site";
import { ILY_SERVICES, PROJECTS, SKILLS } from "./lib/data";

export default function HomePage() {
  const featuredProjects = PROJECTS.filter((p) => p.highlight).slice(0, 3);
  const topLanguages = SKILLS.filter((s) => s.category === "Language");

  const profilePageLd = {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    mainEntity: {
      "@type": "Person",
      name: SITE.author.name,
      jobTitle: SITE.author.jobTitle,
      url: SITE.url,
      description: SITE.description,
    },
  };

  return (
    <>
      <JsonLd data={profilePageLd} />

      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="grid-bg pointer-events-none absolute inset-0" aria-hidden />
        <div className="container-page relative py-20 sm:py-28 lg:py-32">
          <Reveal>
            <span className="chip chip-accent font-mono uppercase tracking-wider">
              <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden />
              Available for collaboration
            </span>
          </Reveal>

          <Reveal delay={0.05}>
            <h1 className="mt-6 text-4xl font-semibold tracking-tight sm:text-6xl lg:text-7xl text-balance">
              Backend Engineer turning{" "}
              <span className="accent-gradient">ideas into reliable APIs</span>.
            </h1>
          </Reveal>

          <Reveal delay={0.1}>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted">
              Hi, I’m {SITE.author.name} — a backend engineer based in{" "}
              {SITE.author.location}. I build production services in{" "}
              <span className="text-foreground">Golang</span> and{" "}
              <span className="text-foreground">JavaScript</span>, ship features end-to-end
              at PT. Code Development Indonesia, and run my own studio,{" "}
              <Link
                href="/about#startup"
                className="text-accent underline-offset-4 hover:underline"
              >
                ILY Code
              </Link>
              , helping students, creators, and businesses go digital.
            </p>
          </Reveal>

          <Reveal delay={0.15}>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link
                href="/projects"
                className="inline-flex h-11 items-center gap-2 rounded-full bg-accent px-5 text-sm font-semibold text-background transition-colors hover:bg-accent-strong"
              >
                View projects
                <FaArrowRight aria-hidden className="h-3.5 w-3.5" />
              </Link>
              <Link
                href="/contact"
                className="inline-flex h-11 items-center gap-2 rounded-full border border-border px-5 text-sm font-medium text-foreground transition-colors hover:border-accent/40 hover:text-accent"
              >
                Get in touch
              </Link>
              <div className="ml-1 flex items-center gap-2 text-muted">
                <a
                  href={SITE.socials.github}
                  className="grid h-10 w-10 place-items-center rounded-full border border-border hover:text-foreground"
                  target="_blank"
                  rel="noreferrer noopener"
                  aria-label="GitHub"
                >
                  <FaGithub aria-hidden />
                </a>
                <a
                  href={SITE.socials.linkedin}
                  className="grid h-10 w-10 place-items-center rounded-full border border-border hover:text-foreground"
                  target="_blank"
                  rel="noreferrer noopener"
                  aria-label="LinkedIn"
                >
                  <FaLinkedin aria-hidden />
                </a>
                <a
                  href={`mailto:${SITE.author.email}`}
                  className="grid h-10 w-10 place-items-center rounded-full border border-border hover:text-foreground"
                  aria-label="Email"
                >
                  <HiOutlineMail aria-hidden />
                </a>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.2}>
            <dl className="mt-14 grid max-w-2xl grid-cols-2 gap-6 sm:grid-cols-4">
              {[
                { k: "3+", v: "Years shipping Go" },
                { k: "50+", v: "Schools on IlySchool" },
                { k: "80%+", v: "Unit test coverage" },
                { k: "3.65/4.00", v: "Graduated Cum Laude" },
              ].map((s) => (
                <div key={s.v}>
                  <dt className="font-mono text-3xl font-semibold text-foreground">
                    {s.k}
                  </dt>
                  <dd className="mt-1 text-xs uppercase tracking-wider text-muted">
                    {s.v}
                  </dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </section>

      {/* Tech stack ticker */}
      <section
        className="border-y border-border bg-card/40"
        aria-label="Languages I work with"
      >
        <div className="container-page flex flex-wrap items-center gap-x-8 gap-y-3 py-6 text-sm text-muted">
          <span className="font-mono uppercase tracking-wider text-foreground/80">
            Languages
          </span>
          {topLanguages.map(({ name, icon: Icon }) => (
            <span key={name} className="inline-flex items-center gap-2">
              <Icon aria-hidden className="h-4 w-4 text-accent" />
              {name}
            </span>
          ))}
        </div>
      </section>

      {/* Featured projects */}
      <section className="container-page py-20">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <SectionHeading
            eyebrow="Selected work"
            title="Featured projects"
            description="A selection of systems I've helped build — from a web and mobile ERP capstone to production marketplace APIs."
          />
          <Reveal delay={0.1}>
            <Link
              href="/projects"
              className="inline-flex items-center gap-2 text-sm font-medium text-accent hover:underline"
            >
              See all projects <FaArrowRight className="h-3 w-3" aria-hidden />
            </Link>
          </Reveal>
        </div>

        <ul className="mt-4 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {featuredProjects.map((p, i) => (
            <Reveal as="li" key={p.slug} delay={0.05 * i} className="card-surface flex flex-col p-6">
              <div className="flex items-center justify-between text-xs">
                <span className="chip chip-accent">{p.category}</span>
                <span className="font-mono text-muted">{p.year}</span>
              </div>
              <h3 className="mt-4 text-lg font-semibold text-foreground">
                {p.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                {p.blurb}
              </p>
              <ul className="mt-4 flex flex-wrap gap-2">
                {p.stack.slice(0, 5).map((s) => (
                  <li key={s} className="chip font-mono">
                    {s}
                  </li>
                ))}
              </ul>
              <div className="mt-auto pt-6">
                <Link
                  href="/projects"
                  className="inline-flex items-center gap-2 text-sm font-medium text-accent hover:underline"
                >
                  Read more <FaArrowRight className="h-3 w-3" aria-hidden />
                </Link>
              </div>
            </Reveal>
          ))}
        </ul>
      </section>

      {/* ILY Code services */}
      <section
        id="startup"
        className="border-t border-border bg-gradient-to-b from-card/20 to-transparent"
      >
        <div className="container-page py-20">
          <SectionHeading
            eyebrow="My startup"
            title="ILY Code — turn smile into code"
            description="Beyond the day job, I run ILY Code: a small studio shipping web, mobile, and ML projects under three brands."
          />
          <ul className="grid gap-5 md:grid-cols-3">
            {ILY_SERVICES.map((s, i) => (
              <Reveal
                as="li"
                key={s.name}
                delay={0.05 * i}
                className="card-surface flex flex-col p-6"
              >
                <span className="font-mono text-xs uppercase tracking-wider text-accent">
                  {s.tagline}
                </span>
                <h3 className="mt-2 text-xl font-semibold text-foreground">
                  {s.name}
                </h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">
                  {s.description}
                </p>
                <a
                  href={s.href}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="mt-5 inline-flex items-center gap-2 text-sm font-medium text-accent hover:underline"
                >
                  Visit ilycode.my.id{" "}
                  <FaArrowRight className="h-3 w-3" aria-hidden />
                </a>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* CTA */}
      <section className="container-page py-24">
        <Reveal className="card-surface relative overflow-hidden p-10 sm:p-14">
          <div
            className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-accent/20 blur-3xl"
            aria-hidden
          />
          <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl text-balance">
            Have an idea worth building?
          </h2>
          <p className="mt-3 max-w-xl text-muted">
            Whether it’s a marketplace backend, a school website, or a corporate
            site — I’d love to hear what you’re working on.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              href="/contact"
              className="inline-flex h-11 items-center gap-2 rounded-full bg-accent px-5 text-sm font-semibold text-background hover:bg-accent-strong"
            >
              Start a conversation
              <FaArrowRight aria-hidden className="h-3.5 w-3.5" />
            </Link>
            <a
              href={SITE.socials.company}
              target="_blank"
              rel="noreferrer noopener"
              className="inline-flex h-11 items-center gap-2 rounded-full border border-border px-5 text-sm font-medium hover:border-accent/40 hover:text-accent"
            >
              Explore ILY Code
            </a>
          </div>
        </Reveal>
      </section>
    </>
  );
}
