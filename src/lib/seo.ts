import type { Metadata } from "next";

export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://marcin-portfolio-mocha.vercel.app";

/** A sub-page's metadata. openGraph and twitter are spelled out in full:
    Next replaces those objects rather than merging them, so a page that set
    only its title would share with the home page's title, URL and no image. */
export function pageMeta(title: string, description: string, path: string): Metadata {
  const full = `${title} — Marcin Chrzuszcz`;
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title: full,
      description,
      type: "website",
      url: path,
      siteName: "Marcin Chrzuszcz",
      images: [{ url: "/og.jpg", width: 1600, height: 840, alt: full }],
    },
    twitter: { card: "summary_large_image", title: full, description, images: ["/og.jpg"] },
  };
}
