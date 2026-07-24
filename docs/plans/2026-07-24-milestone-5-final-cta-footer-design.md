# Milestone 5 — Final CTA & Footer — Design

**Goal:** Close the page's scroll with a final CTA that repeats the WhatsApp contact path (for anyone who scrolled past Hero without converting) and expand the footer with real, working nav links — no dead links, no new sections. Per `docs/PLAN.md`: closing CTA + footer, full page must flow logically hero → services → trust → final CTA.

## Prerequisite

Milestone 4 (`Trust`/"Como funciona" section, `id="como-funciona"`) is merged to `master`. `app/page.tsx` currently renders `<Hero /><Services /><Trust />`. This milestone adds `<FinalCta />` after `<Trust />` and modifies `SiteFooter`.

## Components

- **New:** `components/sections/final-cta.tsx` — client component (`"use client"`, same reason as `Hero`/`Services`/`Trust`: framer-motion `whileInView` + `prefers-reduced-motion` detection).
- **Modified:** `components/layout/site-footer.tsx` — add a nav block between the brand mark and the copyright.
- **Modified:** `app/page.tsx` — render `<FinalCta />` after `<Trust />`.
- No new dependency: reuses `framer-motion`, `WhatsAppCta` (`components/layout/whatsapp-cta.tsx`), and `lib/whatsapp.ts` unchanged.

## Copy (working draft, adapted from `brand/hunter-ai-landing.html#contato` lines 515–531 — finalized in a dedicated content pass, same as Milestone 4)

- **Eyebrow:** `Comece agora`
- **Heading (`h2`):** `Sua próxima venda está esperando resposta`
- **Lede:** `Chama a gente no WhatsApp e conta o que seu negócio precisa — agente de IA, site novo ou redesign. A resposta é rápida e sem compromisso.`
- **Micro-copy below the button:** `Resposta rápida · sem compromisso`
- **Footer nav labels:** `Serviços` (→ `#servicos`), `Como funciona` (→ `#como-funciona`)

Confirmed against `docs/CLAUDE.md`: no "n8n", no automation-tool naming, no `mailto:`/second contact channel introduced.

## Layout

### Final CTA (`components/sections/final-cta.tsx`)

- `<section id="contato" className="scroll-mt-24 bg-ink py-24 sm:py-32">` → `<div className="mx-auto max-w-4xl px-6">`.
- Card: `relative overflow-hidden rounded-3xl border border-signal/15 bg-white/[0.02] px-6 py-11 text-center sm:px-16 sm:py-16`.
- Radial glow: an absolutely-positioned `div` inside the card, `pointer-events-none`, `inset-0`, background `radial-gradient(600px_300px_at_50%_0%,rgba(46,230,160,0.12),transparent_70%)` (via inline style or Tailwind arbitrary value) — translates the brand reference's `.cta-box::before`, `signal` only, no new color.
- Content stack (all `relative z-10` above the glow, centered):
  - Eyebrow: same pill treatment as Hero/Services/Trust (`font-mono text-xs uppercase tracking-widest text-amber`, or the existing eyebrow component pattern — reuse whatever markup Hero/Services/Trust already use for the eyebrow, don't invent a new treatment).
  - `h2`: `font-display text-3xl font-semibold tracking-tight text-zinc-50 sm:text-4xl`.
  - Lede: `font-body text-base text-zinc-400 sm:text-lg mt-4 mx-auto max-w-xl`.
  - `WhatsAppCta` (default/large sizing — no `className` override needed unless it reads too small in the card context), `mt-9`.
  - Micro-copy: `font-body text-xs text-zinc-400 mt-4`.

### Footer (`components/layout/site-footer.tsx`)

- Current structure: `<footer>` → flex row (`brand+name` left, `copyright` right), stacks to centered column on mobile.
- New structure: 3 blocks — brand mark (unchanged) → `<nav>` with the 2 links (`font-body text-sm text-zinc-400 transition-colors hover:text-zinc-50`, `gap-6` between them) → copyright (unchanged text/styling).
- Desktop (`sm:` and up): `flex-row justify-between` across all 3 blocks.
- Mobile: stacks centered in a column, same as today, nav block sits between brand and copyright.
- No `mailto:`, no WhatsApp link in the footer (the CTA section directly above already covers that — a second WhatsApp link so close together would be redundant, not reinforcing).
- Do **not** port `#problema`, `#resultados`, `#faq` from the brand reference footer — those sections don't exist in this build; linking them would violate PLAN.md's "no dead links/pages" constraint.

## Motion

- `FinalCta`: header block (eyebrow/h2/lede) and the CTA button+micro-copy fade/slide up on scroll into view via framer-motion `whileInView` (`viewport={{ once: true, amount: 0.3 }}`), same `containerVariants`/`itemVariants` stagger pattern as `hero.tsx`/`services.tsx`/`trust.tsx`.
- `prefers-reduced-motion: reduce`: identical detection pattern to `Hero`/`Trust` (`useLayoutEffect` + `matchMedia` + `change` listener); when true, `initial={false}` so everything renders in final position immediately.
- `SiteFooter` does not animate — it's a static footer element, unchanged from today's behavior.
- No new animation library, no scroll-jacking.

## Verify

- `npm run dev`: scrolling Hero → Services → Trust → Final CTA flows logically; the Final CTA card entrance triggers once, respects `prefers-reduced-motion`.
- Footer's 2 nav links scroll to the correct anchors (`#servicos`, `#como-funciona`) without layout jump (`scroll-mt-24` already present on both target sections).
- Mobile (360px): card padding doesn't overflow, footer stacks centered, nav links wrap cleanly if needed.
- Desktop (1280px+): card stays centered within `max-w-4xl`, footer row doesn't feel cramped.
- Contrast check: card text (`text-zinc-50`/`text-zinc-400`/`text-amber` on the card's near-ink background) and footer nav links (`text-zinc-400`, hover `text-zinc-50`) against `bg-ink` — WCAG AA.
- No "n8n"/automation-tool wording anywhere in rendered copy.
- `npm run build` clean.

## Out of scope

- Nav links in `SiteHeader` — explicitly deferred by user decision; header stays WhatsApp-CTA-only for this milestone.
- `mailto:` or any second contact channel beyond WhatsApp.
- Any new page section (`#problema`, `#resultados`, `#faq` from the brand reference) — not part of this build.
- Newsletter signup, social links, legal links (privacy/terms) — not part of PRD scope for this phase.
