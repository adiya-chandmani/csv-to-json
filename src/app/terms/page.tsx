import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms of Service",
  alternates: { canonical: "/terms" },
};

export default function TermsPage() {
  return (
    <section className="prose prose-zinc max-w-3xl">
      <h1>Terms of Service</h1>
      <p>
        This website is provided on an <strong>as-is</strong> basis, without warranties of any kind.
      </p>
      <h2>Use at your own risk</h2>
      <p>
        You are responsible for verifying the output before using it in production systems. We are not liable
        for any losses or damages resulting from use of this tool.
      </p>
      <h2>Acceptable use</h2>
      <p>Do not use the site for unlawful purposes or to violate applicable laws.</p>
      <h2>Changes</h2>
      <p>We may update these terms from time to time by posting a new version on this page.</p>
    </section>
  );
}
