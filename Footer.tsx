import type { Metadata, Viewport } from "next";
import "./globals.css";

/* ─── SEO Metadata ───────────────────────────────── */
export const metadata: Metadata = {
  title: "ICCO Pizza Catering London | Legendary Since 1999",
  description:
    "London's premier pizza catering service since 1999. Halal-certified, family-run. 12\" pizzas from £3.95. Minimum 30 pizzas. Serving offices, events and gatherings across London.",
  keywords: [
    "pizza catering London",
    "halal pizza catering",
    "corporate pizza London",
    "ICCO pizza",
    "Fitzrovia pizza",
    "office catering London",
    "event pizza catering",
    "London pizza delivery",
  ],
  openGraph: {
    title: "ICCO Pizza Catering London | Legendary Since 1999",
    description:
      "London's premier pizza catering service. Halal options available. From 30 pizzas, starting at £3.95 each.",
    type: "website",
    locale: "en_GB",
    url: "https://icco.co.uk/catering",
    siteName: "ICCO Pizza Catering",
  },
  twitter: {
    card: "summary_large_image",
    title: "ICCO Pizza Catering London",
    description: "London's legendary pizza catering since 1999.",
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        {/* ICCO Brand Fonts: Rammetto One (titles) · Carter One (accents) · Montserrat (body/nav) */}
        <link
          href="https://fonts.googleapis.com/css2?family=Rammetto+One&family=Carter+One&family=Montserrat:ital,wght@0,300;0,400;0,500;0,600;0,700;0,800;0,900;1,400;1,600&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="antialiased">{children}</body>
    </html>
  );
}
