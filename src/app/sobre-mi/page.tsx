import type { Metadata } from "next";
import AboutMe from "@/components/AboutMe";
import Contact from "@/components/Contact";

export const metadata: Metadata = {
  title: "Sobre mí",
  description: "De las cocinas de Londres y Madrid al código: quién hay detrás de cada web.",
  alternates: { canonical: "/sobre-mi" },
};

export default function SobreMiPage() {
  return (
    <>
      <AboutMe as="h1" />
      <Contact />
    </>
  );
}
