import type { Metadata } from "next";
import { Fraunces, Inter, DM_Mono } from "next/font/google";
import "./globals.css";
import { LanguageProvider } from "@/context/LanguageContext";
import SmoothScroll from "@/components/SmoothScroll";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Analytics } from "@vercel/analytics/react";
import { SITE_URL } from "@/lib/seo";

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  display: "swap",
  axes: ["opsz", "SOFT", "WONK"],
});

// Stands in for Neue Haas Grotesk, which is a licensed Monotype family and
// cannot be fetched here. Same neo-grotesque skeleton; a taller x-height and
// more open apertures are the visible differences. Variable, so no weight list.
const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

// Not a variable family, so every weight here is another file over the wire.
// 400 is the only one rendered: the mono runs are the About Me section, the
// Projects meta labels and the 404 label, none of which set a font-weight.
// Add a weight back the moment you write `font-semibold` on something mono —
// without it the browser synthesises a fake bold.
const dmMono = DM_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
  weight: ["400"],
});


// One graph, two nodes sharing the Person by @id. ProfilePage because a bare
// Person isn't a rich-result type; ProfessionalService is what local search
// reads: a service-area business in Madrid, no street address. Prices mirror
// the services page (translations.ts) — change them together.
const PERSON_ID = `${SITE_URL}/#person`;
const offer = (name: string, price: number) => ({
  "@type": "Offer",
  priceCurrency: "EUR",
  priceSpecification: { "@type": "PriceSpecification", minPrice: price, priceCurrency: "EUR" },
  itemOffered: { "@type": "Service", name },
});
const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "ProfilePage",
      mainEntity: {
        "@type": "Person",
        "@id": PERSON_ID,
        name: "Marcin Chrzuszcz",
        jobTitle: "Web Developer",
        url: SITE_URL,
        image: `${SITE_URL}/portrait.jpg`,
        sameAs: [
          "https://github.com/mch-codes",
          "https://www.linkedin.com/in/marcin-chrzuszcz/",
        ],
      },
    },
    {
      "@type": "ProfessionalService",
      "@id": `${SITE_URL}/#business`,
      name: "Marcin Chrzuszcz — Diseño web",
      description: "Webs a medida para negocios de Madrid, sin plantillas y hechas a mano.",
      url: SITE_URL,
      image: `${SITE_URL}/og.jpg`,
      founder: { "@id": PERSON_ID },
      areaServed: { "@type": "City", name: "Madrid" },
      priceRange: "700€ – 2.500€",
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Diseño web",
        itemListElement: [
          offer("Landing page", 700),
          offer("Portfolio", 1200),
          offer("Tienda online", 2500),
        ],
      },
    },
  ],
};

// Stated once — it was three copies of the same two strings, and they had
// already drifted apart once.
// Mirrors the hero (headline, subline, eyebrow) so a search result or a
// shared link says what the page says. The price stays here as a reason to
// click; the hero leaves it to Services.
const TITLE = "Marcin Chrzuszcz — Webs a medida para negocios de Madrid";
const DESCRIPTION =
  "Webs a medida para negocios de Madrid, sin plantillas y hechas a mano. De las cocinas al código. Desde 700€.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  // Sub-pages set a short title ("Servicios y precios") and get the name appended.
  title: { default: TITLE, template: "%s — Marcin Chrzuszcz" },
  description: DESCRIPTION,
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    type: "website",
    url: SITE_URL,
    siteName: "Marcin Chrzuszcz",
    // 1600x840, not the usual 1200x630. Same 1.91:1 ratio, but the hero sizes
    // the vertical surname at 17vh against a ~900px budget (About.tsx), so at
    // 630px tall the last letters of "Chrzuszcz" fall off the bottom. Shoot it
    // taller and every scraper downscales from a whole layout.
    images: [{ url: "/og.jpg", width: 1600, height: 840, alt: TITLE }],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: ["/og.jpg"],
  },
};

// No cookies() here: reading one made every request render on the server and
// the HTML uncacheable. "es" is what the server renders anyway; LanguageProvider
// corrects <html lang> on the client for a visitor who picked English.
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es" className={`${fraunces.variable} ${inter.variable} ${dmMono.variable}`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body>
        <LanguageProvider>
          <SmoothScroll>
            {/* Shared by every route, so the bar and footer don't remount on
                navigation (Navigation observes the footer element once). */}
            <Navigation />
            <main>{children}</main>
            <Footer />
          </SmoothScroll>
        </LanguageProvider>
        <Analytics />
      </body>
    </html>
  );
}
