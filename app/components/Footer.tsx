import Image from "next/image";
import Link from "next/link";
import { FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa";
import { HiOutlineExternalLink } from "react-icons/hi";
import { SITE } from "../lib/site";

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer
      className="mt-24 border-t border-border bg-card/40"
      aria-labelledby="footer-heading"
    >
      <h2 id="footer-heading" className="sr-only">
        Footer
      </h2>
      <div className="container-page py-12">
        <div className="grid gap-10 md:grid-cols-3">
          <div>
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-base font-semibold tracking-tight text-foreground"
            >
              <Image
                src="/logo.png"
                alt=""
                aria-hidden
                width={28}
                height={28}
                className="h-7 w-7"
              />
              Yusnar Setiyadi<span className="text-accent">.</span>
            </Link>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-muted">
              Backend Engineer building robust APIs in Golang and JavaScript. Founder
              of ILY Code — turning ideas into clean digital solutions.
            </p>
          </div>

          <nav aria-label="Footer" className="text-sm">
            <p className="text-xs font-semibold uppercase tracking-wider text-muted">
              Sitemap
            </p>
            <ul className="mt-3 space-y-2">
              <li>
                <Link
                  href="/"
                  className="text-muted hover:text-foreground"
                >
                  Home
                </Link>
              </li>
              <li>
                <Link
                  href="/about"
                  className="text-muted hover:text-foreground"
                >
                  About
                </Link>
              </li>
              <li>
                <Link
                  href="/projects"
                  className="text-muted hover:text-foreground"
                >
                  Projects
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="text-muted hover:text-foreground"
                >
                  Contact
                </Link>
              </li>
            </ul>
          </nav>

          <div className="text-sm">
            <p className="text-xs font-semibold uppercase tracking-wider text-muted">
              Elsewhere
            </p>
            <ul className="mt-3 space-y-2">
              <li>
                <a
                  className="inline-flex items-center gap-2 text-muted hover:text-foreground"
                  href={SITE.socials.github}
                  target="_blank"
                  rel="noreferrer noopener"
                >
                  <FaGithub aria-hidden /> GitHub
                </a>
              </li>
              <li>
                <a
                  className="inline-flex items-center gap-2 text-muted hover:text-foreground"
                  href={SITE.socials.linkedin}
                  target="_blank"
                  rel="noreferrer noopener"
                >
                  <FaLinkedin aria-hidden /> LinkedIn
                </a>
              </li>
              <li>
                <a
                  className="inline-flex items-center gap-2 text-muted hover:text-foreground"
                  href={SITE.socials.company}
                  target="_blank"
                  rel="noreferrer noopener"
                >
                  <HiOutlineExternalLink aria-hidden /> ILY Code
                </a>
              </li>
              <li>
                <a
                  className="inline-flex items-center gap-2 text-muted hover:text-foreground"
                  href={`mailto:${SITE.author.email}`}
                >
                  <FaEnvelope aria-hidden /> Email
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-2 border-t border-border pt-6 text-xs text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {SITE.author.name}. Built with Next.js, TypeScript, and
            Tailwind.
          </p>
          <p className="font-mono">{SITE.author.location}</p>
        </div>
      </div>
    </footer>
  );
}
