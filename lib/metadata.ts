import type { Metadata } from "next";

const SHARE_IMAGE_ALT = "Paxvio: the trusted path forward"; // same as app/opengraph-image.alt.txt

/**
 * Per-page metadata. Next.js replaces (does not merge) a parent's `openGraph` and `twitter` objects when a
 * page sets them, so each page states its own title, description and URL here. Without this, every page
 * would share the home page's og:url and og:title.
 *
 * Gotcha (checked 2026-11-27 on the dev server): once a nested page sets `openGraph`/`twitter`, the
 * file-based app/opengraph-image.png and app/twitter-image.png are NOT applied to it any more, so the
 * share image vanished from /websites etc. They are listed explicitly below. (/brand has the same gap.)
 */
export function pageMetadata({
  title,
  description,
  path,
}: {
  title: string;
  description: string;
  /** Path on paxvio.com, starting with "/". */
  path: string;
}): Metadata {
  const url = `https://paxvio.com${path === "/" ? "" : path}`;
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title,
      description,
      url,
      siteName: "Paxvio",
      type: "website",
      locale: "en_US",
      images: [{ url: "/opengraph-image.png", width: 1200, height: 630, alt: SHARE_IMAGE_ALT }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [{ url: "/twitter-image.png", width: 1200, height: 630, alt: SHARE_IMAGE_ALT }],
    },
  };
}
