// Builds the full metadata (title, description, canonical URL and social
// preview) for one page. Next.js merges `openGraph` and `twitter` shallowly:
// a page that sets either one replaces the layout's whole object, image
// included. Going through this helper keeps every page complete.
import type { Metadata } from "next";
import { SITE } from "@/lib/site";

export const HOME_TITLE = `${SITE.name} — ${SITE.tagline}`;

export function pageMetadata({
  title,
  description,
  path,
  locale = "en_US",
}: {
  title: string;
  description: string;
  path: string;
  locale?: string;
}): Metadata {
  const image = { width: 1200, height: 630, alt: HOME_TITLE };

  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title,
      description,
      url: path,
      siteName: SITE.name,
      locale,
      type: "website",
      images: [{ url: "/opengraph-image", ...image }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [{ url: "/twitter-image", ...image }],
    },
  };
}
