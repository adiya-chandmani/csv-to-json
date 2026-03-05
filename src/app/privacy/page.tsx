import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy",
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  return (
    <section className="prose prose-zinc max-w-3xl">
      <h1>Privacy Policy</h1>
      <p>
        <strong>Short version:</strong> this tool runs in your browser. Your CSV content is not sent to a server.
      </p>
      <h2>What we collect</h2>
      <ul>
        <li>No account information.</li>
        <li>No uploaded files (there is no server upload feature).</li>
      </ul>
      <h2>Analytics</h2>
      <p>
        This site currently does not include third-party analytics. If analytics are added later, this policy
        will be updated.
      </p>
      <h2>Contact</h2>
      <p>
        Questions? See <a href="/contact">/contact</a>.
      </p>
    </section>
  );
}
