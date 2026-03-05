import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"),
  title: {
    default: "CSV to JSON Converter (Free, Fast, Private)",
    template: "%s | CSV to JSON Converter",
  },
  description:
    "Convert CSV to JSON instantly in your browser. Paste CSV or upload a file, choose delimiter, and export JSON. Free, fast, and privacy-friendly.",
  alternates: { canonical: "/" },
  robots: { index: true, follow: true },
  openGraph: {
    title: "CSV to JSON Converter",
    description:
      "Convert CSV to JSON instantly in your browser. Paste CSV or upload a file, choose delimiter, and export JSON.",
    url: "/",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "CSV to JSON Converter",
    description:
      "Convert CSV to JSON instantly in your browser. Paste CSV or upload a file, choose delimiter, and export JSON.",
  },
};

const nav = [
  { href: "/", label: "Tool" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
  { href: "/privacy", label: "Privacy" },
  { href: "/terms", label: "Terms" },
];

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="min-h-dvh bg-white text-zinc-900 antialiased">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-zinc-900 focus:px-3 focus:py-2 focus:text-white"
        >
          Skip to content
        </a>

        <header className="border-b border-zinc-200">
          <div className="mx-auto flex max-w-5xl items-center justify-between gap-4 px-4 py-4">
            <Link href="/" className="font-semibold tracking-tight">
              CSV → JSON
            </Link>
            <nav aria-label="Primary" className="flex flex-wrap gap-3 text-sm">
              {nav.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="rounded-md px-2 py-1 text-zinc-700 hover:text-zinc-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-zinc-900"
                >
                  {item.label}
                </Link>
              ))}
            </nav>
          </div>
        </header>

        <main id="main" className="mx-auto max-w-5xl px-4 py-8">
          {children}
        </main>

        <footer className="border-t border-zinc-200">
          <div className="mx-auto max-w-5xl px-4 py-8 text-sm text-zinc-600">
            <p>
              Built as a tiny, static-first microtool. Your data stays in your browser.
            </p>
            <p className="mt-2">
              © {new Date().getFullYear()} CSV to JSON Converter
            </p>
          </div>
        </footer>
      </body>
    </html>
  );
}
