import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import AboutMe from "@/components/AboutMe";
import Contact from "@/components/Contact";

export const metadata: Metadata = pageMeta(
  "Sobre mí",
  "De las cocinas de Londres y Madrid al código: quién hay detrás de cada web.",
  "/sobre-mi",
);

export default function SobreMiPage() {
  return (
    <>
      <AboutMe as="h1" />
      <Contact />
    </>
  );
}
