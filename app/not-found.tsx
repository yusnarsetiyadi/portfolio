import Link from "next/link";
import type { Metadata } from "next";
import { FaArrowLeft } from "react-icons/fa";

export const metadata: Metadata = {
  title: "404 — Not Found",
  description: "The page you’re looking for doesn’t exist.",
  robots: { index: false, follow: false },
};

export default function NotFound() {
  return (
    <section className="container-page flex min-h-[60vh] flex-col items-center justify-center py-24 text-center">
      <span className="font-mono text-7xl font-semibold text-accent">404</span>
      <h1 className="mt-6 text-3xl font-semibold tracking-tight sm:text-4xl">
        This page doesn’t exist.
      </h1>
      <p className="mt-3 max-w-md text-muted">
        The link might be broken, or the page may have moved.
      </p>
      <Link
        href="/"
        className="mt-8 inline-flex h-11 items-center gap-2 rounded-full bg-accent px-5 text-sm font-semibold text-background hover:bg-accent-strong"
      >
        <FaArrowLeft aria-hidden className="h-3.5 w-3.5" />
        Back to home
      </Link>
    </section>
  );
}
