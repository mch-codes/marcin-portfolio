"use client";

import Link from "next/link";
import { useLanguage } from "@/context/LanguageContext";
import { scrollToTop } from "@/lib/scroll";
import { BADGE } from "@/components/Section";
import { CONTACT_EMAIL as EMAIL } from "@/lib/constants";

const LINKEDIN = "https://www.linkedin.com/in/marcin-chrzuszcz/";
const GITHUB = "https://github.com/mch-codes";

function LinkedInIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  );
}

function GitHubIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
      <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
    </svg>
  );
}

function MailIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4">
      <rect x="2" y="4" width="20" height="16" rx="2" />
      <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
    </svg>
  );
}

export default function Footer() {
  const { t } = useLanguage();
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-border py-10 bg-bg">
      {/* One row from xl: below it the two groups don't fit side by side and
          the tagline was squeezed into a narrow column at 768 and 1024. */}
      <div className="px-6 md:px-16 flex flex-col xl:flex-row items-center justify-between gap-6">
        {/* Wraps and centres below sm: on one row at 390px the badge got
            squeezed into an oval and the privacy link ran off the edge. */}
        <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-2">
          {/* Takes over from the floating badge, which hides itself once the
              footer is on screen — same disc, same job, so the control never
              appears twice. */}
          <button onClick={scrollToTop} aria-label={t.nav.top} title={t.nav.top} className={BADGE}>
            MC
          </button>
          <span className="hidden sm:block w-px h-4 bg-border" />
          <p className="text-xs text-muted">{t.footer.copy}</p>
          <span className="text-xs text-muted">© {year}</span>
          <span className="hidden sm:block w-px h-4 bg-border" />
          <Link href="/aviso-legal" className="text-xs text-muted hover:text-text transition-colors">
            {t.footer.legal}
          </Link>
          <Link href="/politica-privacidad" className="text-xs text-muted hover:text-text transition-colors">
            {t.footer.privacy}
          </Link>
        </div>

        <div className="flex items-center gap-5">
          <p className="text-xs text-muted italic hidden sm:block">
            {/* Same superscript asterisk the section Footnotes carry, sized down
                to this line. In the markup, not the copy, so both languages get it. */}
            <span aria-hidden className="align-super text-text text-sm leading-none -mr-0.5">*</span>
            {t.footer.tagline}
          </p>

          {/* p-2.5 brings each 21px icon up to a 44px+ tap target; the padding
              is the gap now, and -mx-2.5 keeps the outer icons on the gutter. */}
          <div className="flex items-center -mx-2.5">
            <a
              href={LINKEDIN}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="p-2.5 text-muted hover:text-text transition-colors duration-200"
            >
              <LinkedInIcon />
            </a>
            <a
              href={GITHUB}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="p-2.5 text-muted hover:text-text transition-colors duration-200"
            >
              <GitHubIcon />
            </a>
            <a
              href={`mailto:${EMAIL}`}
              aria-label="Email"
              className="p-2.5 text-muted hover:text-text transition-colors duration-200"
            >
              <MailIcon />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
