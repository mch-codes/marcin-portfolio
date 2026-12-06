"use client";

import { m } from "framer-motion";
import Link from "next/link";
import { useLanguage } from "@/context/LanguageContext";
import { SectionHeader, Reveal, CTA, HAIRLINE_WIPE } from "@/components/Section";
import { scrollToSection } from "@/lib/scroll";

const withPeriod = (s: string) => (/[.!?]$/.test(s) ? s : `${s}.`);

type ServiceCard = { title: string; desc: string; price: string; delivery: string; features: string[] };
type LineItem = { label: string; price: string; desc?: string };

/**
 * Puts the picked tier in the contact form's message box, then takes the
 * visitor there. A direct DOM write rather than lifted state or a context:
 * the textarea is uncontrolled and Contact is a sibling three components
 * away, so wiring a provider through the page to carry one string costs more
 * than it buys. Missing box means the form is showing its success panel —
 * nothing to fill, and the scroll still happens.
 */
function pickService(title: string, template: string) {
  const box = document.querySelector<HTMLTextAreaElement>('textarea[name="message"]');
  // Only overwrite our own earlier prefill, never what the visitor typed.
  if (box && (!box.value || box.value === box.dataset.prefill)) {
    box.value = box.dataset.prefill = template.replace("{service}", title);
  }
  scrollToSection("contact");
}

function ServiceCardItem({ card, delay, h1Page }: { card: ServiceCard; delay: number; h1Page: boolean }) {
  // One level under the section heading: h2 on /servicios (heading is the h1).
  const Title = h1Page ? "h2" : "h3";
  const { t } = useLanguage();

  return (
    // A real `#contact` link, not a button: it is a jump to another part of
    // this page, it works with JS off, and unlike <button> its content model
    // allows the feature <ul> inside. The click is intercepted only to fill
    // the form and to hand the scroll to Lenis.
    //
    // Three Reveals rather than one on the whole card: title, then body, then
    // price. All three hang off the card's own delay, so the per-card stagger
    // from the grid still holds.
    // h-full + mt-auto on the price: grid rows stretch, so the price line
    // sits on the same baseline across all three cards even though the
    // feature lists differ in length.
    <a
      href="#contact"
      onClick={(e) => {
        e.preventDefault();
        pickService(card.title, t.services.pick_message);
      }}
      className="group flex flex-col items-start text-left w-full max-w-xs h-full rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-4 focus-visible:ring-offset-bg"
    >
      <Reveal delay={delay}>
        <Title className="text-2xl font-bold text-text tracking-tight leading-tight">
          {withPeriod(card.title)}
        </Title>
      </Reveal>

      <Reveal delay={delay + 0.25} className="flex flex-col items-start w-full">
        <p className="mt-4 text-base text-muted leading-relaxed">{card.desc}</p>
        {/* Hairline before the feature list separates the pitch sentence from
            the spec sheet — the two were reading as one paragraph before. The
            mono dash echoes the mono price below, so features read as data
            rather than more prose.
            On card hover a text-coloured line wipes left-to-right over the
            border, same gesture as the nav underline and the CTA fill. The
            border stays as the resting state, so nothing moves on load. */}
        <ul className={`mt-5 w-full flex flex-col gap-2.5 border-t border-border pt-4 ${HAIRLINE_WIPE}`}>
          {card.features.map((item) => (
            <li key={item} className="flex gap-2.5 text-sm text-muted leading-relaxed">
              <span aria-hidden className="font-mono text-xs text-border-light mt-0.5 shrink-0">
                --
              </span>
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </Reveal>

      <Reveal delay={delay + 0.5} className="mt-auto flex flex-col items-start w-full">
        {/* delay-100 so the two hairlines wipe top-then-bottom rather than
            firing as one block. */}
        <p className={`mt-5 pt-4 w-full flex items-baseline justify-between gap-4 border-t border-border font-mono text-sm font-semibold text-text ${HAIRLINE_WIPE} before:delay-100`}>
          {card.price}
          {/* The card's only affordance — without it a whole clickable card
              looks like plain type. Muted at rest so it reads as a mark
              rather than a second price, and it steps to full text colour
              with the hairline above it. Same justify-between row as
              LineItemRow below. */}
          <span aria-hidden className="text-muted transition-colors duration-300 group-hover:text-text">
            &rarr;
          </span>
        </p>
        <p className="mt-2 font-mono text-xs text-muted">
          {t.services.delivery_label} {card.delivery}
        </p>
      </Reveal>
    </a>
  );
}

/** A compact label/price row, used for the Add-ons and Maintenance strips
 * below the core cards. Same hairline-and-mono vocabulary as the cards, just
 * flattened into a list instead of three tiers of prose — these aren't full
 * packages, they don't need the same weight. */
function LineItemRow({ item }: { item: LineItem }) {
  return (
    // Both spans are already text-text, so the hover lands on the rule
    // instead of the type: the row's hairline darkens a step.
    // The optional description sits under the label in muted, so the
    // label/price baseline pairing stays the row's first line.
    <li className="flex items-baseline justify-between gap-4 py-3 text-sm border-b border-border first:border-t transition-colors duration-200 hover:border-border-light">
      <span className="text-text">
        {item.label}
        {item.desc && <span className="block mt-1 text-xs text-muted leading-relaxed">{item.desc}</span>}
      </span>
      <span className="font-mono text-text shrink-0">{item.price}</span>
    </li>
  );
}

function LineItemGroup({ heading, items, delay }: { heading: string; items: LineItem[]; delay: number }) {
  return (
    <Reveal delay={delay} className="w-full">
      <p className="font-mono text-xs uppercase tracking-wider text-muted">{heading}</p>
      <ul className="mt-4">
        {items.map((item) => (
          <LineItemRow key={item.label} item={item} />
        ))}
      </ul>
    </Reveal>
  );
}

export default function Services({ as = "h2" }: { as?: "h1" | "h2" }) {
  const { t } = useLanguage();

  // Technical SEO ships with every tier, so it's appended here once rather
  // than copied into three feature lists per language.
  const s = t.services;
  const cards: ServiceCard[] = [
    { title: s.card1_title, desc: s.card1_desc, price: s.card1_price, delivery: s.card1_delivery, features: [...s.card1_features, s.seo_feature] },
    { title: s.card2_title, desc: s.card2_desc, price: s.card2_price, delivery: s.card2_delivery, features: [...s.card2_features, s.seo_feature] },
    { title: s.card3_title, desc: s.card3_desc, price: s.card3_price, delivery: s.card3_delivery, features: [...s.card3_features, s.seo_feature] },
  ];

  return (
    // cursor-default so the pointer stays an arrow across the cards instead of
    // flicking to an I-beam over every line of type. The CTA is an <a>, which
    // has its own cursor rule, so it still gets the hand.
    <section id="services" className="py-20 md:py-24 relative overflow-hidden cursor-default">
      <SectionHeader word={t.services.title} as={as} />

      <div className="px-6 md:px-16">
        {/* Three tiers now instead of four — Maintenance and the former
            fourth card moved down into the line-item strips below, since
            they aren't full packages and don't need three Reveals of prose
            each. max-w-5xl / 3 cols keeps each card at roughly the same
            width it had in the old 2-col / max-w-4xl layout. */}
        <div className="mt-24 md:mt-32 mx-auto max-w-5xl grid grid-cols-1 md:grid-cols-3 gap-x-12 gap-y-14">
          {cards.map((card, i) => (
            <ServiceCardItem key={i} card={card} delay={i * 0.2} h1Page={as === "h1"} />
          ))}
        </div>

        {/* Add-ons and Maintenance: same max-w-5xl rail as the cards above,
            narrowed to a single reading column so the label/price rows don't
            stretch edge-to-edge on wide screens. */}
        <div className="mt-20 md:mt-24 mx-auto max-w-5xl grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-12">
          <LineItemGroup heading={t.services.addons_heading} items={t.services.addons} delay={0.1} />
          <LineItemGroup heading={t.services.maintenance_heading} items={t.services.maintenance} delay={0.2} />
        </div>

        {/* Terms for everything above: same mono/muted voice as the line-item
            headings, on the same rail. */}
        <Reveal delay={0.25} className="mt-8 mx-auto max-w-5xl flex flex-wrap items-baseline justify-between gap-x-8 gap-y-2">
          <p className="font-mono text-xs text-muted leading-relaxed">{t.services.terms}</p>
          {/* Proof beside the prices: the work is what makes them credible. */}
          <Link href="/proyectos" className="py-2.5 text-sm font-semibold text-text underline-offset-4 hover:underline">
            {t.services.proof_cta} <span aria-hidden>&rarr;</span>
          </Link>
        </Reveal>

        <m.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6, delay: 0.2, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] }}
          // max-w-5xl to match the rails above, so the button's left edge
          // lands on the first card's, not on the page gutter.
          className="mt-16 md:mt-20 mx-auto max-w-5xl flex flex-wrap items-center gap-x-6 gap-y-3"
        >
          {/* Same jump to the form as every other CTA — a mailto: did nothing
              on a phone without a mail app set up. */}
          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              scrollToSection("contact");
            }}
            className={CTA}
          >
            {t.services.cta_button}
          </a>
          {/* The reassurance sits beside the button it de-risks, not across
              the page in the far gutter. */}
          <p className="font-mono text-xs text-muted leading-relaxed">{t.services.cta_text}</p>
        </m.div>
      </div>
    </section>
  );
}
