"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { m, AnimatePresence } from "framer-motion";
import { useLanguage } from "@/context/LanguageContext";
import type { Language } from "@/lib/translations";
import { scrollToSection, scrollToTop } from "@/lib/scroll";
import { BADGE, Dot } from "@/components/Section";

const LANGS: Language[] = ["es", "en"];

/** Every focusable control in the bar shares one ring, so keyboard focus
    doesn't change shape as you tab across the nav. */
const FOCUS_RING =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-bg";

/** Shared by the nav links and the language buttons so they read as one row:
    muted until hovered, with a rule that wipes in from the left. */
const NAV_ITEM =
  `relative text-base font-semibold lowercase transition-colors duration-200 after:absolute after:left-0 after:-bottom-1 after:h-px after:w-full after:bg-current after:origin-left after:scale-x-0 after:transition-transform after:duration-200 hover:after:scale-x-100 ${FOCUS_RING}`;

/** Plain text, same weight and size as the links — the active language is the
    one at full text colour, so no pill or border is needed to mark it. */
function LangToggle({ className = "" }: { className?: string }) {
  const { language, setLanguage } = useLanguage();

  return (
    <div className={`flex items-center gap-2 ${className}`}>
      {LANGS.map((lang, i) => (
        <span key={lang} className="flex items-center gap-2">
          {i > 0 && <span className="text-border select-none">/</span>}
          <button
            onClick={() => setLanguage(lang)}
            aria-current={language === lang ? "true" : undefined}
            // before: widens the tap target to ~40×47 without moving the
            // underline (NAV_ITEM's after:) or the row's spacing.
            className={`${NAV_ITEM} before:absolute before:-inset-2 ${language === lang ? "text-text" : "text-muted hover:text-text"}`}
          >
            {lang}
          </button>
        </span>
      ))}
    </div>
  );
}

export default function Navigation() {
  const { t } = useLanguage();
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [scrolled, setScrolled] = useState(false);
  const [pastHero, setPastHero] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [atFooter, setAtFooter] = useState(false);
  // The bar lives in the layout, so this runs once per page load: the same
  // load on which About.tsx plays its intro. Only the home hero has one; a
  // sub-page opened directly shows the bar straight away. Not rendered into
  // markup, so no hydration mismatch.
  const [introDelay] = useState(() =>
    typeof window !== "undefined" && location.pathname !== "/" ? 0 : 0.6
  );

  // Escape or a tap anywhere outside the bar closes the mobile menu.
  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setMenuOpen(false);
    const onDown = (e: PointerEvent) =>
      !document.querySelector("header")?.contains(e.target as Node) && setMenuOpen(false);
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onDown);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onDown);
    };
  }, [menuOpen]);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
      // The hero is min-h-screen, so one viewport is its height. 0.8 rather
      // than 1 so the badge is already in place as the next section arrives.
      setPastHero(window.scrollY > window.innerHeight * 0.8);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // The footer carries its own copy of the badge, so the floating one steps
  // aside once the footer is on screen rather than sitting on top of it. An
  // observer, not a scroll threshold: the footer's offset moves with the
  // content above it, and Lenis drives real scrollTop so this fires normally.
  useEffect(() => {
    const footer = document.querySelector("footer");
    if (!footer) return;
    const io = new IntersectionObserver(([entry]) => setAtFooter(entry.isIntersecting));
    io.observe(footer);
    return () => io.disconnect();
  }, []);

  // Each item is its own page, except "cómo trabajo": it lives only on home,
  // and a page repeating those four cards would just be a copy.
  const navLinks = [
    { label: t.nav.projects, href: "/proyectos" },
    { label: t.nav.services, href: "/servicios" },
    { label: t.nav.process, href: "/#process" },
    { label: t.nav.about, href: "/sobre-mi" },
    { label: t.nav.contact, href: "/contacto" },
  ];

  /** Already on home, the in-page link scrolls with Lenis (and moves focus)
      rather than letting the router jump. Everything else is a plain Link. */
  const onNavClick = (e: React.MouseEvent, href: string) => {
    setMenuOpen(false);
    if (isHome && href.startsWith("/#")) {
      e.preventDefault();
      scrollToSection(href.slice(2));
    }
  };

  const showBadge = pastHero && !atFooter;

  return (
    <>
    {/* Floating monogram. Hidden over the hero — the hero already carries the
        name at full size, so the badge there is the same word twice. It fades
        in once the first section takes over as the thing being scrolled.
        Kept mounted rather than unmounted so the fade has something to run on;
        inert + aria-hidden take it out of the tab order and the a11y tree
        while invisible.

        Bottom-left, hard against the edge and deliberately off the sections'
        px-6 md:px-16 gutter — it reads as a viewport control, not as part of
        the text column. Bottom-left also puts it under Next's dev-tools bubble
        in `next dev`; that bubble does not exist in a production build, so the
        overlap is local only.

        Opaque page-bg fill with an ink ring, so no backdrop-blur — that only
        did anything under the old translucent bg. The fill matters here more
        than in the footer: this one floats over whatever is scrolling past,
        including the full-bleed wordmarks. No hover state. */}
    <button
      onClick={scrollToTop}
      aria-label="MC, back to top"
      inert={!showBadge}
      aria-hidden={!showBadge}
      className={`${BADGE} fixed bottom-2 left-2 z-50 transition-opacity duration-300 ${
        showBadge ? "opacity-100" : "opacity-0 pointer-events-none"
      }`}
    >
      MC
    </button>

    {/* Last thing on screen: the hero assembles in the centre and moves out
        to its corners (About.tsx), and the bar drops in as they land.
        -100% of its own height, not a nudge — it starts genuinely off the page,
        so it needs no fade to hide the entrance. Re-time against About.tsx if
        that sequence changes. */}
    <m.header
      initial={{ y: "-100%" }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, delay: introDelay, ease: [0.22, 1, 0.36, 1] }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 border-b ${
        scrolled
          ? "bg-bg/90 backdrop-blur-xl border-border/50"
          : "bg-transparent border-transparent"
      }`}
    >
      {/* Three columns rather than justify-between: the 1fr side columns split
          the leftover space evenly, so the links centre on the bar itself and
          stay put no matter what the logo or the toggle measure. Centring them
          inside a flex row would instead park them midway between those two,
          which drifts as soon as either changes width or the language does. */}
      <div className="px-6 md:px-16 h-16 grid grid-cols-[1fr_auto_1fr] items-center">
        {/* Columns are assigned explicitly because the first one is empty now
            that the monogram is gone. Left to auto-placement the nav would fall
            into column 1 and the centring would collapse. */}

        {/* Home link on every page. Already on home, it scrolls back to the
            top instead of re-navigating to the same route. On home it stays
            hidden until the hero's name has flown into its place (About.tsx,
            rule in globals.css). */}
        <Link
          href="/"
          data-nav-name
          onClick={(e) => {
            if (isHome) {
              e.preventDefault();
              scrollToTop();
            }
          }}
          className={`col-start-1 justify-self-start text-xl font-black tracking-tighter text-text ${FOCUS_RING}`}
        >
          <Dot text="Marcin" />
        </Link>

        {/* Desktop nav — the middle column. Collapses to zero width below xl,
            leaving the two side columns to behave as a plain split bar. xl: the
            five links plus the toggle need ~800px, and at 768 and 1024 they wrapped
            into the logo with the toggle off screen. */}
        <nav className="col-start-2 hidden xl:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={(e) => onNavClick(e, link.href)}
              aria-current={pathname === link.href ? "page" : undefined}
              // The current page keeps its underline drawn.
              className={`${NAV_ITEM} text-text ${pathname === link.href ? "after:scale-x-100" : ""}`}
            >
              {link.label}
            </Link>
          ))}
          <LangToggle />
        </nav>

        <div className="col-start-3 justify-self-end flex items-center gap-3">
          {/* Wrapped rather than given `hidden md:flex` directly: LangToggle's
              own class list already carries `flex`, and two unprefixed display
              utilities on one element resolve by stylesheet order, not intent. */}
          <div className="xl:hidden">
            <LangToggle />
          </div>

          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className={`xl:hidden text-muted hover:text-text transition-colors p-3 -m-2 ${FOCUS_RING}`}
            aria-label="Toggle menu"
            aria-expanded={menuOpen}
          >
            <div className="w-5 flex flex-col gap-1.5">
              <span className={`block h-px bg-current transition-all duration-300 ${menuOpen ? "rotate-45 translate-y-2" : ""}`} />
              <span className={`block h-px bg-current transition-all duration-300 ${menuOpen ? "opacity-0" : ""}`} />
              <span className={`block h-px bg-current transition-all duration-300 ${menuOpen ? "-rotate-45 -translate-y-2" : ""}`} />
            </div>
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {menuOpen && (
          <m.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="xl:hidden bg-bg/95 backdrop-blur-md border-b border-border overflow-hidden"
          >
            <nav className="flex flex-col px-6 md:px-16 py-4 gap-4">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={(e) => onNavClick(e, link.href)}
                  aria-current={pathname === link.href ? "page" : undefined}
                  // Current page underlined, same cue as the desktop bar.
                  className={`text-text text-base font-semibold lowercase py-1 border-b border-border last:border-0 text-left ${pathname === link.href ? "underline underline-offset-4" : ""} ${FOCUS_RING}`}
                >
                  {link.label}
                </Link>
              ))}
            </nav>
          </m.div>
        )}
      </AnimatePresence>
    </m.header>
    </>
  );
}
