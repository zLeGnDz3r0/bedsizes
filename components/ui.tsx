import type { Metadata } from "next";
import Link from "next/link";
import { LOOKUPS, NAV } from "@/lib/sizes";
import { getSiteUrl, SITE_NAME, SITE_TAGLINE } from "@/lib/site";
import { NavLinks } from "./NavLinks";

export function Header() {
  return (
    <header className="site-header">
      <div className="wrap">
        <Link className="wordmark" href="/">
          {SITE_NAME}
        </Link>
        <p className="tagline">{SITE_TAGLINE}</p>
        <NavLinks items={NAV} />
      </div>
    </header>
  );
}

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap">
        <p>
          US inches from the Better Sleep Council (ISPA) and manufacturer specs.
          Centimetres are exact conversions (1 in = 2.54 cm) unless the source is
          metric. No shop, no cart, no affiliates.
        </p>
        <p>
          {SITE_NAME} · {SITE_TAGLINE.toLowerCase()} · no tracking
        </p>
        <ul className="related">
          <li>
            <Link href="/queen-mattress-dimensions">Queen 60×80</Link>
          </li>
          <li>
            <Link href="/us-vs-uk-eu-mattress-sizes">US vs UK/EU</Link>
          </li>
          <li>
            <Link href="/sheet-fit">Sheet fit</Link>
          </li>
          <li>
            <Link href="/crib-mattress-size">Crib</Link>
          </li>
        </ul>
      </div>
    </footer>
  );
}

export function JsonLd({ data }: { data: Record<string, unknown> }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

export function SourcesNote({
  items,
}: {
  items: { label: string; href: string; note: string }[];
}) {
  return (
    <aside className="sources-note">
      <strong>Sources.</strong>{" "}
      {items.map((item, i) => (
        <span key={`${item.href}-${i}`}>
          {i > 0 ? " " : null}
          <a href={item.href} rel="noopener noreferrer">
            {item.label}
          </a>
          : {item.note}
        </span>
      ))}
    </aside>
  );
}

export function Faq({ items }: { items: { q: string; a: string }[] }) {
  return (
    <div className="faq">
      {items.map((item) => (
        <details key={item.q}>
          <summary>{item.q}</summary>
          <p>{item.a}</p>
        </details>
      ))}
    </div>
  );
}

export function LookupDir() {
  return (
    <ul className="dir">
      {LOOKUPS.map((item) => (
        <li key={item.href}>
          <Link href={item.href}>
            <span className="dir-q">{item.question}</span>
            <span className="dir-a">{item.answer}</span>
          </Link>
        </li>
      ))}
    </ul>
  );
}

export function pageMetadata({
  title,
  description,
  path,
}: {
  title: string;
  description: string;
  path: string;
}): Metadata {
  const url = `${getSiteUrl()}${path === "/" ? "" : path}`;
  const fullTitle = `${title} · ${SITE_NAME}`;
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      title: fullTitle,
      description,
      url,
      siteName: SITE_NAME,
      type: "website",
      locale: "en_US",
    },
    twitter: {
      card: "summary",
      title: fullTitle,
      description,
    },
  };
}

export function faqJsonLd(items: { q: string; a: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: { "@type": "Answer", text: item.a },
    })),
  };
}
