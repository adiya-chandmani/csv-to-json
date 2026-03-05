import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <section className="prose prose-zinc max-w-3xl">
      <h1>About</h1>
      <p>
        This site is a small, fast microtool for converting CSV to JSON. It is designed to be static-first and
        privacy-friendly: the conversion runs locally in your browser.
      </p>
      <p>
        If you have feedback or requests (like additional delimiters or different output shapes), feel free to
        reach out on the contact page.
      </p>
    </section>
  );
}
