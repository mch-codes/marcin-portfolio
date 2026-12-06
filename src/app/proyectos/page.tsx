import type { Metadata } from "next";
import Projects from "@/components/Projects";
import Contact from "@/components/Contact";

export const metadata: Metadata = {
  title: "Proyectos",
  description:
    "Webs hechas para negocios de Madrid: almenos1minuto, Hebras y Oidoo. Para quién, qué hice y con qué tecnología.",
  alternates: { canonical: "/proyectos" },
};

export default function ProyectosPage() {
  return (
    <>
      <Projects full />
      <Contact />
    </>
  );
}
