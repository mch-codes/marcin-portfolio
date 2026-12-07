import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import Projects from "@/components/Projects";
import Contact from "@/components/Contact";

export const metadata: Metadata = pageMeta(
  "Proyectos: webs para negocios de Madrid",
  "Webs hechas para negocios de Madrid: almenos1minuto, Hebras y Oidoo. Para quién, qué hice y con qué tecnología.",
  "/proyectos",
);

export default function ProyectosPage() {
  return (
    <>
      <Projects full />
      <Contact />
    </>
  );
}
