"use client";

import Image from "next/image";
import Link from "next/link";
import { useLanguage } from "@/context/LanguageContext";
import { SectionHeader, Reveal } from "@/components/Section";

const oidooStack = ["Next.js", "TypeScript", "Supabase", "Vercel"];
const freelanceStack = ["Next.js", "TypeScript", "Tailwind"];

function ArrowUpRight() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
      <path
        d="M3 13L13 3M13 3H6M13 3v7"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function GitHubIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
      <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8Z" />
    </svg>
  );
}

// Captured by `npm run shot` (see scripts/screenshot.mjs): desktop shots at
// 1280x800, the phone shot at 390x844.
const desktop = (name: string) => ({ src: `/${name}-screenshot.webp`, width: 1280, height: 800 });
const phone = (name: string) => ({ src: `/${name}-screenshot.webp`, width: 390, height: 844 });
type Shot = ReturnType<typeof desktop>;

type ProjectCard = {
  /** Anchor on /proyectos, so a row on the home list lands on its story. */
  slug: string;
  tag: string;
  status?: string;
  title: string;
  desc: string;
  stack: string[];
  demoUrl: string;
  demoLabel: string;
  githubUrl?: string;
  screenshot: string;
  forWho: string;
  built: string;
  gallery: Shot[];
};

/** `full`: the /proyectos page — every project as a case study, the wordmark
    as the page's h1. Otherwise the home list, which links into that page. */
export default function Projects({ full = false }: { full?: boolean }) {
  const { t } = useLanguage();

  // almenos1minuto leads, then Hebras — client work before product. Oidoo closes as credibility rather than as
  // the headline: it says the code holds up, not that you should buy it.
  const projects: ProjectCard[] = [
    {
      tag: t.projects.client_tag,
      status: t.projects.oidoo_status,
      slug: "almenos1minuto",
      title: t.projects.almenos_name,
      desc: t.projects.almenos_desc,
      stack: freelanceStack,
      demoUrl: "https://almenos1minuto.vercel.app",
      demoLabel: t.projects.client_cta,
      screenshot: "/almenos1minuto-screenshot.webp",
      forWho: t.projects.almenos_for,
      built: t.projects.almenos_built,
      gallery: [
        desktop("almenos1minuto"),
        desktop("almenos1minuto-coleccion"),
        desktop("almenos1minuto-pieza"),
        desktop("almenos1minuto-prensa"),
        phone("almenos1minuto-mobile"),
      ],
    },
    {
      tag: t.projects.client_tag,
      status: t.projects.oidoo_status,
      slug: "hebras",
      title: t.projects.hebras_name,
      desc: t.projects.hebras_desc,
      stack: freelanceStack,
      demoUrl: "https://hebras-lemon.vercel.app",
      demoLabel: t.projects.client_cta,
      githubUrl: "https://github.com/mch-codes/hebras",
      screenshot: "/hebras-screenshot.webp",
      forWho: t.projects.hebras_for,
      built: t.projects.hebras_built,
      gallery: [desktop("hebras"), desktop("hebras-coleccion"), desktop("hebras-contacto"), phone("hebras-mobile")],
    },
    {
      tag: t.projects.oidoo_tag,
      status: t.projects.oidoo_status,
      slug: "oidoo",
      title: t.projects.oidoo_name,
      desc: t.projects.oidoo_tagline,
      stack: oidooStack,
      demoUrl: "https://www.oidoo.app",
      demoLabel: t.projects.oidoo_cta,
      screenshot: "/oidoo-screenshot.webp",
      forWho: t.projects.oidoo_for,
      built: t.projects.oidoo_built,
      gallery: [desktop("oidoo"), desktop("oidoo-funcionalidades"), desktop("oidoo-precio"), phone("oidoo-mobile")],
    },
  ];

  return (
    <section id="projects" className="py-8 md:py-10 relative">
      <SectionHeader word={t.projects.headline} phrase={t.projects.page_h1} as={full ? "h1" : "h2"} />

      <div className="px-6 md:px-16">
        {full ? (
          <div className="mt-8 md:mt-10 flex flex-col gap-14 md:gap-20">
            {projects.map((p, i) => (
              <ProjectStory key={p.slug} project={p} first={i === 0} />
            ))}
          </div>
        ) : (
          <>
            <ProjectIndex projects={projects} />
            {/* Home no longer carries prices, so the work points to them. */}
            <div className="mt-10 flex flex-wrap gap-x-10 gap-y-2">
              <Link href="/proyectos" className="inline-flex items-center gap-1.5 py-2.5 text-base font-semibold underline-offset-4 hover:underline">
                {t.projects.all_cta} <span aria-hidden>&rarr;</span>
              </Link>
              <Link href="/servicios" className="inline-flex items-center gap-1.5 py-2.5 text-base font-semibold underline-offset-4 hover:underline">
                {t.projects.services_cta} <span aria-hidden>&rarr;</span>
              </Link>
            </div>
          </>
        )}
      </div>
    </section>
  );
}

/**
 * The work as an index: one hairline row per project, text on the left and
 * its screenshot beside it. The screenshot is always on screen — it used to
 * appear on desktop only as a cursor-following preview on hover, so the work
 * itself was mostly invisible. Below md it stacks under the text.
 */
function ProjectIndex({ projects }: { projects: ProjectCard[] }) {
  const { t } = useLanguage();

  return (
    <ul className="mt-8 md:mt-10 border-t border-border">
      {projects.map((p, i) => (
        <li key={p.title} className="group border-b border-border text-text">
          {/* Reveal is inside the li (a ul may only hold li). Its transform
              makes it the containing block for the link's after:inset-0, so
              the hit area is the whole row. minmax(0,…) so a long name can't
              widen its row past the page. */}
          {/* Side by side from lg, 40/60: below that the text column got
              squeezed to ~210px and "almenos1minuto" ran under the image, so
              tablets stack like phones. From xl the image caps at 28rem. */}
          <Reveal className="relative grid lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] xl:grid-cols-[minmax(0,1fr)_minmax(0,28rem)] lg:items-center lg:gap-10 py-8 xl:py-10">
            {/* contents below lg: the text's children join the row's grid, so
                `order` can put the screenshot straight after the title on
                phones and tablets — the visual hook first, then the copy. */}
            <div className="contents lg:block">
              <p className="font-mono text-xs uppercase tracking-widest text-muted">{p.tag}</p>
              {/* "almenos1minuto" is 14 characters and has to fit a 390px phone. */}
              <h3 className="mt-2 text-[clamp(1.75rem,8.5vw,3rem)] md:text-[clamp(2rem,4vw,3rem)] lg:text-[clamp(1.75rem,3vw,3rem)] font-bold tracking-tighter leading-none [overflow-wrap:anywhere]">
                <Link
                  href={`/proyectos#${p.slug}`}
                  className="after:absolute after:inset-0 focus-visible:outline-none focus-visible:after:ring-2 focus-visible:after:ring-accent"
                >
                  <span className="inline-block transition-transform duration-500 ease-out group-hover:translate-x-3 motion-reduce:transition-none motion-reduce:group-hover:translate-x-0">
                    {p.title}
                  </span>
                </Link>
              </h3>
              <p className="order-2 lg:order-none mt-4 text-sm text-muted leading-relaxed max-w-md">{p.desc}</p>
              {/* Lifted above the row's hit area so it goes to the live site
                  rather than to the case study. */}
              <a
                href={p.demoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="order-2 lg:order-none justify-self-start relative z-10 inline-flex items-center gap-1.5 mt-3 py-2.5 text-base font-semibold whitespace-nowrap underline-offset-4 hover:underline"
              >
                {p.demoLabel}
                <ArrowUpRight />
              </a>
            </div>

            <Image
              src={p.screenshot}
              alt={`${t.projects.shot_alt} ${p.title}`}
              width={1280}
              height={800}
              sizes="(max-width: 1023px) 100vw, 60vw"
              loading={i === 0 ? "eager" : undefined}
              className="order-1 lg:order-none mt-5 lg:mt-0 w-full aspect-[16/10] object-cover object-top border border-border"
            />
          </Reveal>
        </li>
      ))}
    </ul>
  );
}

/**
 * One project on /proyectos: what it is, the screenshots, and who it was for,
 * what I did and with what. Same content the home list used to open in a
 * dialog, laid out on the page so it can be linked to and read in full.
 */
function ProjectStory({ project: p, first }: { project: ProjectCard; first: boolean }) {
  const { t } = useLanguage();

  return (
    // scroll-mt clears the fixed header when /proyectos#slug is opened.
    <article id={p.slug} className="scroll-mt-24 border-t border-border pt-10">
      <Reveal>
        <p className="font-mono text-xs uppercase tracking-widest text-muted">
          {p.tag}
          {p.status ? ` · ${p.status}` : ""}
        </p>
        <h2 className="mt-2 text-[clamp(1.75rem,8.5vw,3.75rem)] md:text-[clamp(2.5rem,6vw,3.75rem)] font-bold tracking-tighter leading-none">
          {p.title}
        </h2>
        <p className="mt-4 max-w-xl text-base md:text-lg text-muted leading-relaxed">{p.desc}</p>
      </Reveal>

      {/* Every cell the same 16:10 box: desktop shots fill it, the phone shot
          sits inside it on the card grey, so the grid stays even. */}
      <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 gap-3 md:gap-4">
        {p.gallery.map((shot, i) => {
          const isPhone = shot.width < shot.height;
          return (
            <div
              key={shot.src}
              className={`relative aspect-[16/10] overflow-hidden border border-border ${isPhone ? "bg-card" : ""}`}
            >
              <Image
                src={shot.src}
                alt={`${p.title} — ${i + 1}/${p.gallery.length}`}
                fill
                sizes="(max-width: 639px) 100vw, 50vw"
                // The page's first shot is its largest paint: don't lazy-load it.
                loading={first && i === 0 ? "eager" : undefined}
                fetchPriority={first && i === 0 ? "high" : undefined}
                className={isPhone ? "object-contain py-4" : "object-cover object-top"}
              />
            </div>
          );
        })}
      </div>

      <dl className="mt-10 grid gap-5 md:grid-cols-[10rem_1fr] md:gap-x-8 max-w-4xl text-base leading-relaxed">
        <dt className="text-xs font-mono tracking-widest text-muted uppercase md:pt-1">{t.projects.for_label}</dt>
        <dd className="-mt-3 md:mt-0">{p.forWho}</dd>
        <dt className="text-xs font-mono tracking-widest text-muted uppercase md:pt-1">{t.projects.built_label}</dt>
        <dd className="-mt-3 md:mt-0">{p.built}</dd>
        <dt className="text-xs font-mono tracking-widest text-muted uppercase md:pt-1">{t.projects.stack_label}</dt>
        <dd className="-mt-3 md:mt-0">{p.stack.join(" · ")}</dd>
      </dl>

      <div className="mt-8 flex items-center gap-6">
        <a
          href={p.demoUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 py-2.5 text-base font-semibold underline-offset-4 hover:underline"
        >
          {p.demoLabel}
          <ArrowUpRight />
        </a>
        {p.githubUrl && (
          <a
            href={p.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="p-2.5 text-muted hover:text-text transition-colors"
            aria-label={`${p.title} — GitHub`}
          >
            <GitHubIcon />
          </a>
        )}
      </div>
    </article>
  );
}
