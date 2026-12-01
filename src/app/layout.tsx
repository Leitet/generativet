import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import { JsonLd } from "@/components/json-ld";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { getFeed } from "@/lib/rss";
import { LINKS, REVALIDATE_SECONDS, SITE_NAME, SITE_URL } from "@/lib/site";
import { metaDescription, stripHtml } from "@/lib/text";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

export const revalidate = REVALIDATE_SECONDS;

export const viewport: Viewport = {
  themeColor: "#0e1115",
  width: "device-width",
  initialScale: 1,
};

export async function generateMetadata(): Promise<Metadata> {
  const feed = await getFeed();
  const description = metaDescription(stripHtml(feed.description));
  return {
    metadataBase: new URL(SITE_URL),
    title: {
      default: SITE_NAME,
      template: `%s · ${SITE_NAME}`,
    },
    description,
    applicationName: SITE_NAME,
    alternates: {
      types: {
        "application/rss+xml": LINKS.rss,
      },
    },
    openGraph: {
      type: "website",
      locale: "sv_SE",
      url: SITE_URL,
      siteName: SITE_NAME,
      title: SITE_NAME,
      description,
      images: [{ url: "/opengraph-image.png", alt: SITE_NAME }],
    },
    twitter: {
      card: "summary_large_image",
      title: SITE_NAME,
      description,
      images: ["/opengraph-image.png"],
    },
  };
}

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const feed = await getFeed();
  const description = stripHtml(feed.description);

  return (
    <html lang="sv" className={inter.variable}>
      <body className="bg-ink font-sans text-paper antialiased">
        <a className="skip-link" href="#innehall">
          Hoppa till innehåll
        </a>
        <SiteHeader />
        <main id="innehall">{children}</main>
        <SiteFooter />
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@type": "PodcastSeries",
            name: feed.title,
            description,
            url: SITE_URL,
            inLanguage: "sv",
            webFeed: LINKS.rss,
            image: feed.image,
            sameAs: [LINKS.spotify, LINKS.discord, LINKS.shop],
          }}
        />
      </body>
    </html>
  );
}
