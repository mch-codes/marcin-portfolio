import type { Metadata } from "next";
import Services from "@/components/Services";
import Contact from "@/components/Contact";

export const metadata: Metadata = {
  title: "Servicios y precios",
  description:
    "Landing page desde 700€, portfolio desde 1.200€, tienda online desde 2.500€. Extras, mantenimiento y plazos de entrega.",
  alternates: { canonical: "/servicios" },
};

export default function ServiciosPage() {
  return (
    <>
      <Services as="h1" />
      <Contact />
    </>
  );
}
