import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import Services from "@/components/Services";
import Contact from "@/components/Contact";

export const metadata: Metadata = pageMeta(
  "Diseño web en Madrid: servicios y precios",
  "Landing page desde 700€, portfolio desde 1.200€, tienda online desde 2.500€. Extras, mantenimiento y plazos de entrega.",
  "/servicios",
);

export default function ServiciosPage() {
  return (
    <>
      <Services as="h1" />
      <Contact />
    </>
  );
}
