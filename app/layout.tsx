import type { Metadata, Viewport } from "next";
import { SiteHeader } from "@/components/site/SiteHeader";
import { SiteFooter } from "@/components/site/SiteFooter";
import "./globals.css";

/** Colors the phone browser bar (the strip by the clock) to match the solid header. */
export const viewport: Viewport = {
  themeColor: "#060D18",
};

export const metadata: Metadata = {
  metadataBase: new URL("https://paxvio.com"),
  title: "Paxvio | Software that runs real businesses",
  description: "We build software that runs real businesses, starting with the DTF builder for print shops, and we design and build websites for businesses of any kind. We run our own on it first.",
  authors: [{ name: "Paxvio" }],
  openGraph: {
    title: "Paxvio | Software that runs real businesses",
    description: "We build software that runs real businesses, starting with the DTF builder for print shops, and we design and build websites for businesses of any kind. We run our own on it first.",
    url: "https://paxvio.com",
    siteName: "Paxvio",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Paxvio | Software that runs real businesses",
    description: "We build software that runs real businesses, starting with the DTF builder for print shops, and we design and build websites for businesses of any kind. We run our own on it first.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://api.fontshare.com" crossOrigin="anonymous" />
        <link rel="preconnect" href="https://cdn.fontshare.com" crossOrigin="anonymous" />
        <link
          href="https://api.fontshare.com/v2/css?f=satoshi@400,500,600,700,900&display=swap"
          rel="stylesheet"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Organization",
              name: "Paxvio",
              url: "https://paxvio.com",
              description: "We build software that runs real businesses, starting with the DTF builder for print shops, and we design and build websites for businesses of any kind. We run our own on it first.",
            }),
          }}
        />
      </head>
      <body className="antialiased">
        <a href="#main-content" className="skip-nav">
          Skip to main content
        </a>

        <SiteHeader />

        {children}

        <SiteFooter />
      </body>
    </html>
  );
}
