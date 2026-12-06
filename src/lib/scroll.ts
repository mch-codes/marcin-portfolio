import type Lenis from "lenis";

let _lenis: Lenis | null = null;

export function registerLenis(lenis: Lenis) {
  _lenis = lenis;
}

/* Per-call, not on the Lenis instance: the instance duration also governs the
   wheel, and slowing that makes the whole page feel laggy under the hand. A
   click is a different gesture — it asks for a journey, not a nudge. */
const CLICK_DURATION = 1;

export function scrollToSection(id: string) {
  const el = document.getElementById(id);
  if (!el) return;
  const heading = (el.querySelector("h2, h3") ?? el) as HTMLElement;
  // The hash makes the section linkable and gives Back somewhere to return to;
  // pushState rather than location.hash so the browser doesn't jump first.
  if (location.hash !== `#${id}`) history.pushState(null, "", `#${id}`);
  // Keyboard focus follows the jump, so Tab continues from the section rather
  // than from the nav. preventScroll: the scroll below is the one we want.
  heading.tabIndex = -1;
  heading.style.outline = "none"; // a ring around a heading is noise; it isn't a control
  heading.focus({ preventScroll: true });
  if (_lenis) {
    _lenis.scrollTo(heading, { offset: -96, duration: CLICK_DURATION });
  } else {
    // No Lenis means reduced motion (see SmoothScroll): jump, and keep the
    // same offset so the heading doesn't land under the fixed header.
    window.scrollTo({ top: heading.getBoundingClientRect().top + window.scrollY - 96 });
  }
}

export function scrollToTop() {
  if (_lenis) {
    _lenis.scrollTo(0, { duration: CLICK_DURATION });
  } else {
    window.scrollTo({ top: 0 });
  }
}

/** Freezes the page under a modal; the modal's own scroller opts out with data-lenis-prevent. */
export function lockScroll(locked: boolean) {
  if (locked) _lenis?.stop();
  else _lenis?.start();
}
