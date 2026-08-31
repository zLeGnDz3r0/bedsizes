import type { Metadata } from "next";
import { Footer, Header } from "@/components/ui";
import { getSiteUrl } from "@/lib/site";
import { SITE_NAME, SITE_TAGLINE } from "@/lib/site";
import "./globals.css";

const description =
  "US mattress dimensions in inches and centimetres: twin, twin XL, full, queen 60×80, king, California king, short queen, RV, crib, plus US vs UK/EU and sheet fit. Sourced. No shop.";

export const metadata: Metadata = {
  metadataBase: new URL(getSiteUrl()),
  title: {
    default: `${SITE_NAME} — ${SITE_TAGLINE}`,
    template: `%s · ${SITE_NAME}`,
  },
  description,
  robots: { index: true, follow: true },
  openGraph: {
    siteName: SITE_NAME,
    type: "website",
    locale: "en_US",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <a className="skip" href="#content">
          Skip to content
        </a>
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
