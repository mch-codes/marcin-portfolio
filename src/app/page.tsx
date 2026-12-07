import type { Metadata } from "next";
import dynamic from "next/dynamic";
import About from "@/components/About";

// Below-fold sections — each becomes its own JS chunk, loaded after initial paint
const Projects = dynamic(() => import("@/components/Projects"));
const Process  = dynamic(() => import("@/components/Process"));
const Contact  = dynamic(() => import("@/components/Contact"));

// Set here rather than in the root layout: there, every route without its own
// canonical inherited "/", the 404 included.
export const metadata: Metadata = { alternates: { canonical: "/" } };

/* The front door: who, a taste of the work, how I work, and the ask. The
   detail lives on its own pages (/proyectos, /servicios, /sobre-mi). */
export default function Home() {
  return (
    <>
      <About />
      <Projects />
      <Process />
      <Contact />
    </>
  );
}
