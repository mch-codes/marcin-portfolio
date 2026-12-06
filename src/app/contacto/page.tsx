import type { Metadata } from "next";
import Contact from "@/components/Contact";

export const metadata: Metadata = {
  title: "Contacto",
  description: "Cuéntame tu proyecto. Respondo en 24h, sin compromiso.",
  alternates: { canonical: "/contacto" },
};

export default function ContactoPage() {
  return <Contact as="h1" />;
}
