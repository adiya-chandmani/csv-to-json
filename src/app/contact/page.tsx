import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <section className="prose prose-zinc max-w-3xl">
      <h1>Contact</h1>
      <p>
        For support, feature requests, or corrections, email:
        <br />
        <a href="mailto:hello@example.com">hello@example.com</a>
      </p>
      <p>
        If you deploy this on your own domain, you should update this address to one you control.
      </p>
    </section>
  );
}
