import type { Metadata } from "next";
import {
  FaGithub,
  FaLinkedin,
  FaWhatsapp,
  FaMapMarkerAlt,
} from "react-icons/fa";
import { HiOutlineMail } from "react-icons/hi";
import Reveal from "../components/Reveal";
import SectionHeading from "../components/SectionHeading";
import JsonLd from "../components/JsonLd";
import { SITE } from "../lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description: `Get in touch with ${SITE.author.name} — email, LinkedIn, GitHub, or WhatsApp. Based in Tangerang, Indonesia and open to freelance, collaboration, and full-time backend roles.`,
  alternates: { canonical: "/contact" },
  openGraph: {
    title: `Contact · ${SITE.name}`,
    description: `Reach ${SITE.author.name} — backend engineering, ILY Code partnerships, and collaboration inquiries.`,
    url: "/contact",
    type: "website",
  },
};

const CHANNELS = [
  {
    label: "Email",
    detail: SITE.author.email,
    href: `mailto:${SITE.author.email}`,
    icon: HiOutlineMail,
    primary: true,
  },
  {
    label: "WhatsApp",
    detail: SITE.author.phone,
    href: "https://wa.me/6281398447822",
    icon: FaWhatsapp,
  },
  {
    label: "LinkedIn",
    detail: "yusnar-setiyadi",
    href: SITE.socials.linkedin,
    icon: FaLinkedin,
  },
  {
    label: "GitHub",
    detail: "@yusnarsetiyadi",
    href: SITE.socials.github,
    icon: FaGithub,
  },
];

export default function ContactPage() {
  const contactLd = {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    name: `Contact ${SITE.author.name}`,
    url: `${SITE.url}/contact`,
    mainEntity: {
      "@type": "Person",
      name: SITE.author.name,
      email: SITE.author.email,
      telephone: SITE.author.phone,
      url: SITE.url,
      jobTitle: SITE.author.jobTitle,
      contactPoint: {
        "@type": "ContactPoint",
        contactType: "Business inquiries",
        email: SITE.author.email,
        availableLanguage: ["English", "Indonesian"],
      },
    },
  };

  return (
    <>
      <JsonLd data={contactLd} />

      <section className="container-page py-20 sm:py-24">
        <Reveal>
          <span className="chip chip-accent font-mono uppercase tracking-wider">
            Contact
          </span>
        </Reveal>
        <Reveal delay={0.05}>
          <h1 className="mt-5 text-4xl font-semibold tracking-tight sm:text-5xl text-balance">
            Let’s build{" "}
            <span className="accent-gradient">something worthwhile</span>.
          </h1>
        </Reveal>
        <Reveal delay={0.1}>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted">
            Open to freelance, collaboration, and full-time backend roles.
            Whether it’s a marketplace API in Golang, a school website via
            IlySchool, or a custom company profile through IlyCorp — drop a
            line and I’ll get back within a day.
          </p>
        </Reveal>

        <Reveal delay={0.15}>
          <p className="mt-6 inline-flex items-center gap-2 text-sm text-muted">
            <FaMapMarkerAlt aria-hidden className="h-4 w-4 text-accent" />
            Based in {SITE.author.location} · Working remotely worldwide
          </p>
        </Reveal>
      </section>

      <section className="container-page pb-24">
        <SectionHeading
          eyebrow="Channels"
          title="Pick whichever feels easiest"
        />
        <ul className="grid gap-4 sm:grid-cols-2">
          {CHANNELS.map((c, i) => {
            const Icon = c.icon;
            return (
              <Reveal
                as="li"
                key={c.label}
                delay={0.05 * i}
                className={`card-surface p-6 ${
                  c.primary ? "ring-1 ring-accent/30" : ""
                }`}
              >
                <a
                  href={c.href}
                  target={c.href.startsWith("http") ? "_blank" : undefined}
                  rel={
                    c.href.startsWith("http")
                      ? "noreferrer noopener"
                      : undefined
                  }
                  className="flex items-center gap-4"
                >
                  <span className="grid h-12 w-12 place-items-center rounded-full border border-border bg-card text-accent">
                    <Icon aria-hidden className="h-5 w-5" />
                  </span>
                  <span className="flex-1">
                    <span className="block text-xs font-mono uppercase tracking-wider text-muted">
                      {c.label}
                    </span>
                    <span className="mt-1 block text-base font-medium text-foreground">
                      {c.detail}
                    </span>
                  </span>
                  {c.primary ? (
                    <span className="chip chip-accent">Preferred</span>
                  ) : null}
                </a>
              </Reveal>
            );
          })}
        </ul>

        <Reveal className="mt-12 card-surface p-8">
          <h2 className="text-lg font-semibold text-foreground">
            For ILY Code services
          </h2>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted">
            If you’re here for IlyProject, IlySchool, or IlyCorp, you can also
            reach out directly through the studio site — pricing, package
            details, and project intake forms are listed there.
          </p>
          <a
            href={SITE.socials.company}
            target="_blank"
            rel="noreferrer noopener"
            className="mt-5 inline-flex h-11 items-center gap-2 rounded-full border border-accent/40 bg-accent/10 px-5 text-sm font-semibold text-accent hover:bg-accent/20"
          >
            Visit ilycode.my.id
          </a>
        </Reveal>
      </section>
    </>
  );
}
