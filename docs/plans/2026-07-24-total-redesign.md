# Total Redesign Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Replace the current page composition (Hero → Serviços → Trust → CTA final → Footer) with a full cinematic 3D-scroll-driven redesign (Hero → Problema → Serviços → Como funciona → Prova/Resultados → FAQ → CTA final → Footer), a magnificent SEO pass, and an FAQ section — while preserving every non-negotiable constraint (WhatsApp-only CTA, no forms/backend, never mention n8n).

**Architecture:** One persistent `<Canvas>` scene component (`components/visuals/scroll-scene.tsx`, evolving `particle-field.tsx`) driven by a single GSAP ScrollTrigger timeline that morphs across 7 states as the user scrolls; 8 section components in `components/sections/` (3 new, 5 restyled) rendered in `app/page.tsx` in the new order, each overlaying content on the persistent scene via framer-motion entrances; SEO handled at the `app/layout.tsx` + new `app/sitemap.ts`/`app/robots.ts` level plus per-section JSON-LD.

**Tech Stack:** Next.js 16 App Router, React 19, TypeScript, Tailwind CSS v4, `@react-three/fiber` + `@react-three/drei` + `three` (already installed), framer-motion (already installed), GSAP + `@gsap/react` (**new dependency — install in Task 3**).

**Design reference:** `docs/plans/2026-07-24-total-redesign-design.md` — read in full before starting any task.

**Note on process:** No test runner in this project. Verification is manual: `npm run dev` + browser check each task, `npm run lint`/`npm run build` at task boundaries noted below.

## Global Constraints (binding — copy into every task/subagent dispatch)

- No forms, login, or backend calls. The only interactive contact affordance anywhere on the page is `WhatsAppCta` / `lib/whatsapp.ts`'s `wa.me` link — do not add a second channel.
- Never mention "n8n" or any automation-tool name in copy, comments, or commit messages. Public copy always says "agentes de IA humanizados."
- Brand core preserved: `bg-ink` (`#0A0F0D`), `text-signal`/`bg-signal`/`border-signal` (`#2EE6A0`), `text-amber` (`#FFB23E`) stay as-is. New tokens are additive only (see Task 2) — never remove or repurpose the existing three.
- Every animated element MUST fully respect `prefers-reduced-motion: reduce` using the existing shared hook `hooks/use-prefers-reduced-motion.ts` (see `components/sections/hero.tsx`/`trust.tsx`/`final-cta.tsx` for the established `motionKey` remount pattern) — new sections and the 3D scene follow the same pattern, no exceptions.
- No fabricated case studies, testimonials, names, logos, or statistics anywhere (the "Prova/Resultados" section reframes honest trust signals, it does not invent social proof).
- Domain is not finalized — continue the existing `hunterai.com.br` placeholder pattern from Milestone 3's JSON-LD, applied consistently to all new SEO surfaces (metadata, sitemap, robots), each clearly greppable for a future single find-and-replace.
- `app/page.tsx`'s final section order after this plan: `Hero → Problema → Services → Trust → Prova → Faq → FinalCta`, with `SiteHeader`/`SiteFooter` unchanged wrapper positions.

## Mandatory design/SEO/psychology tooling — REQUIRED FOR ALL TASKS

Per explicit user instruction, every task below must actually invoke all of its listed skills/agents, not treat them as optional:

- **Content/SEO/psychology (Task 1):** `copywriting`, `copy-editing`, `customer-research`, `marketing-psychology`, `marketing-strategy-pmm`, `ai-seo`, `schema` skills.
- **Design tokens (Task 2):** `design-dna`, `frontend-design`, `ui-design-system`, `tailwind-patterns` skills.
- **3D/motion engine (Task 3):** `threejs-scenes`, `threejs-geometries`, `threejs-materials`, `threejs-lights`, `threejs-camera`, `threejs-animation`, `threejs-renderers`, `threejs-helpers`, `gsap-core`, `gsap-scrolltrigger`, `gsap-timeline`, `gsap-react`, `gsap-performance`, `gsap-utils`, `motion-design` skills.
- **Every section build task (4-10):** `frontend-design`, `motion-design`, `tailwind-patterns`, `ui-design-system`, `ui-ux-pro-max` skills; `shadcn` MCP consulted before hand-rolling any primitive (accordion for FAQ, etc.).
- **SEO technical pass (Task 11):** `seo-fundamentals`, `seo-optimizer`, `seo-audit`, `ai-seo`, `schema`, `site-architecture` skills; `seo-analyzer` agent.
- **Accessibility & performance QA (Task 12):** `web-design-guidelines` skill; `accessibility-tester` agent; `web-performance-optimization` skill.
- **Design quality review (Task 13):** `ui-designer` agent, `ui-ux-designer` agent, `screenshot-ui-analyzer` agent, `web-design-reviewer` command, `screenshot` skill.
- **Whole-redesign review (Task 14):** `code-reviewer`, `security-auditor`, `unused-code-cleaner`, `seo-specialist` agents; final whole-page `accessibility-tester` pass; `systematic-debugging` skill for any non-trivial fix.

---

### Task 1: Content, SEO & FAQ copy spec pass

**Mandatory tooling:** `copywriting`, `copy-editing`, `customer-research`, `marketing-psychology`, `marketing-strategy-pmm`, `ai-seo`, `schema` skills — all invoked while producing this task's output.

**Files:**
- Create: `docs/plans/2026-07-24-total-redesign-content-spec.md`

**Interfaces:**
- Produces: the exact, final copy strings every later task pastes verbatim — Hero headline/subhead, Problema copy, Serviços card copy revisions (if any), Como funciona copy revisions (if any), Prova/Resultados copy, all 8 FAQ question/answer pairs, CTA final copy revisions (if any), and SEO copy (page `<title>`, meta description, OG title/description, per-section heading text for the heading-hierarchy audit).

- [ ] **Step 1:** Read the current copy in `components/sections/hero.tsx`, `services.tsx`, `trust.tsx`, `final-cta.tsx` and the design spec's section-by-section list (`docs/plans/2026-07-24-total-redesign-design.md` §1, §4). Using `customer-research` and `marketing-psychology`, identify the specific purchase objections a Brazilian SMB owner has about AI-humanized WhatsApp attendance (trust in AI sounding robotic, cost uncertainty, technical setup fear, switching WhatsApp numbers, "will this actually convert leads") — these drive both the Problema section framing and the FAQ answers.

- [ ] **Step 2:** Write Hero headline/subhead (bigger, more "spectacular" per the new display type scale — still no invented claims/numbers), Problema section copy (1-2 lines naming the pain, tension-building per the 3D scene's "fracture" state), and Prova/Resultados copy (honest trust signals: what happens after contact, response-time expectation, human+AI framing — no fabricated testimonials/logos/stats) using the `copywriting` skill, matching the established voice from Hero/Services/Trust.

- [ ] **Step 3:** Write all 8 FAQ question/answer pairs listed in the design spec §4 (chatbot-vs-humanized, no-tech-needed, launch timeline, "does the customer notice it's AI", WhatsApp+Instagram+site scope, pricing→WhatsApp redirect, keep-existing-number, redesign-vs-rebuild), using `marketing-psychology` to frame each answer around removing the specific objection it targets, and `ai-seo` to phrase each answer as a direct, self-contained, quotable block (answer-first sentence, no "it depends" hedging) so AI answer engines can cite it accurately.

- [ ] **Step 4:** Write SEO copy: page `<title>` (≤60 chars), meta description (≤155 chars), Open Graph title/description, using `ai-seo`/`schema` skills to keep language consistent with the FAQ's `FAQPage` schema requirements (the visible FAQ answer text and the JSON-LD `acceptedAnswer.text` must match exactly — write it once here, both Task 9 and Task 11 paste from this doc).

- [ ] **Step 5:** Run every string through the `copy-editing` skill: pt-BR grammar/punctuation, no filler, no line that reads awkwardly at typical mobile/desktop widths. Hard constraint: no mention of "n8n" or any automation-tool name anywhere.

- [ ] **Step 6:** Write `docs/plans/2026-07-24-total-redesign-content-spec.md` with every finalized string labeled by destination (e.g. "Hero — h1", "FAQ — Q3 question", "FAQ — Q3 answer (== JSON-LD acceptedAnswer.text)", "Metadata — title").

- [ ] **Step 7: Commit**
```bash
git add docs/plans/2026-07-24-total-redesign-content-spec.md
git commit -m "docs: finalize redesign copy, FAQ content, and SEO copy spec"
```

---

### Task 2: Design token extension (visual foundation)

**Mandatory tooling:** `design-dna`, `frontend-design`, `ui-design-system`, `tailwind-patterns` skills.

**Files:**
- Modify: `app/globals.css`

**Interfaces:**
- Produces: new CSS custom properties/Tailwind theme tokens later tasks reference by name — `--color-ink-deep` (secondary gradient tone), `--color-glow` (cyan-white specular accent), and expanded `font-display` size utilities for the larger hero type scale. Exact hex values are decided during this task via `design-dna`/`frontend-design`, not pre-frozen.

- [ ] **Step 1:** Read `app/globals.css`'s current `@theme` block (ink/signal/amber token definitions) and `brand/hunter-ai-brandbook.html` for brand constraints. Using `design-dna`, derive the secondary ink gradient tone (`--color-ink-deep`, a slightly darker/desaturated variant of `#0A0F0D`) and the tertiary glow tone (`--color-glow`, a desaturated cyan-white, e.g. in the `#E8FFF5`–`#F0FFFA` range — final value picked by contrast-testing against `#0A0F0D` for AA-safe usage as a subtle accent, not body text).

- [ ] **Step 2:** Add both as new `@theme` custom properties in `app/globals.css`, alongside (not replacing) the existing `--color-ink`/`--color-signal`/`--color-amber` definitions, generating the corresponding Tailwind utilities (`bg-ink-deep`, `text-glow`, `border-glow`, etc.) the same way the existing tokens do.

- [ ] **Step 3:** Using `frontend-design` and `tailwind-patterns`, extend the `font-display` size scale with 1-2 larger steps (e.g. a `text-display-xl`/`clamp()`-based fluid hero size) so Task 4's Hero can hit the "spectacular first glance" scale without inventing ad-hoc arbitrary values inline.

- [ ] **Step 4:** Verify with `npm run dev`: confirm the new utility classes are generated (inspect via a scratch element or browser devtools computed styles) and `npm run build` stays clean.

- [ ] **Step 5: Commit**
```bash
git add app/globals.css
git commit -m "feat: add secondary ink gradient, glow accent, and larger display type scale tokens"
```

---

### Task 3: 3D cinematic scroll-scene engine

**Mandatory tooling:** `threejs-scenes`, `threejs-geometries`, `threejs-materials`, `threejs-lights`, `threejs-camera`, `threejs-animation`, `threejs-renderers`, `threejs-helpers`, `gsap-core`, `gsap-scrolltrigger`, `gsap-timeline`, `gsap-react`, `gsap-performance`, `gsap-utils`, `motion-design` skills.

**Files:**
- Create: `components/visuals/scroll-scene.tsx`
- Create: `components/visuals/scroll-scene-loader.tsx`
- Modify: `package.json` (add `gsap` and `@gsap/react`)
- Delete: `components/visuals/particle-field.tsx` (superseded — its depth-cue/reduced-motion logic is carried into `scroll-scene.tsx`)

**Interfaces:**
- Consumes: nothing from earlier tasks besides the design tokens (Task 2) for particle color.
- Produces: `ScrollSceneLoader` — a client component with **zero props**, rendered exactly once near the top of `app/page.tsx` (fixed/absolute full-viewport positioning, behind section content via `z-index`). Dynamically imports `ScrollScene` with `ssr: false` and a static gradient/crosshair fallback (`<div>` using `bg-ink`/`bg-ink-deep`) shown until the WebGL bundle loads. Section components (Tasks 4-10) do **not** import Three.js directly — they only need `id` attributes matching the ScrollTrigger targets defined inside `scroll-scene.tsx` (`#hero`, `#problema`, `#servicos`, `#como-funciona`, `#resultados`, `#faq`, `#contato` — these must match the `id` each section task assigns its own `<section>`).

- [ ] **Step 1:** Run `npm install gsap @gsap/react`.

- [ ] **Step 2:** Read `components/visuals/particle-field.tsx` in full — carry forward its `prefers-reduced-motion` detection pattern (now via the shared `usePrefersReducedMotion` hook instead of the old inline version) and its depth-cue vertex-coloring technique.

- [ ] **Step 3:** Build `components/visuals/scroll-scene.tsx` (`"use client"`) implementing the 7-state scene from the design spec's table (§3): a single `<Canvas>` containing a particle system (~800-1200 points, capped lower on mobile per Step 5) whose per-point target positions are driven by a GSAP timeline built with `useGSAP` (`@gsap/react`) and `ScrollTrigger`, `scrub: true`, pinned to the full document height (`trigger: document.body` or a wrapping ref, `start`/`end` spanning top-to-bottom of the page). Each of the 7 states (hero coalesce → problema fracture → serviços 3-cluster → como-funciona pipeline → resultados steady orbit → faq recede/fade → cta resolve) is a labeled position on the timeline, keyed to the matching section's `id` via `ScrollTrigger.create({ trigger: "#problema", ... })` (one trigger per section, added to the master timeline) rather than one giant scrub across the whole page, so each section's state change is scoped to its own scroll range. Use `threejs-camera`/`threejs-animation` guidance for the camera drift/push-in per state and `gsap-scrolltrigger`/`gsap-timeline` for correct trigger/scrub wiring; use `motion-design` to pace the transitions (weighty/deliberate easing, no bounce).

- [ ] **Step 4:** Reduced motion: when `usePrefersReducedMotion()` returns `true`, skip creating any `ScrollTrigger` entirely and render each state's **final resting frame** as a static composed scene (no timeline, no scrub) — motion is enhancement only, matching the rest of the page's established pattern.

- [ ] **Step 5:** Mobile/perf: detect viewport width (or `navigator.hardwareConcurrency`/a simple `matchMedia("(max-width: 768px)")` check) at mount and halve the particle count, disable any post-processing, and skip the camera push-in on the smaller breakpoint — use `gsap-performance` and `threejs-renderers` guidance to keep this cheap (no runtime feature-detection library needed, a single media query check is sufficient here).

- [ ] **Step 6:** Build `components/visuals/scroll-scene-loader.tsx` (`"use client"`): `next/dynamic` import of `ScrollScene` with `ssr: false`, loading fallback is a plain `<div className="fixed inset-0 -z-10 bg-ink" />` (no flash of unstyled content, no WebGL cost during SSR/first paint).

- [ ] **Step 7:** Delete `components/visuals/particle-field.tsx` and remove any remaining import of it (there should be none outside `hero.tsx`, which Task 4 rewires anyway — check with a repo-wide search before deleting to confirm).

- [ ] **Step 8:** Verify in-browser: `<ScrollSceneLoader />` alone (temporarily rendered in `app/page.tsx` above existing sections, before Task 4 rewires everything) shows the particle field, `npm run build` clean, no console errors about `document`/`window` being undefined during SSR (confirms the `ssr: false` boundary is correct).

- [ ] **Step 9: Commit**
```bash
git add components/visuals/scroll-scene.tsx components/visuals/scroll-scene-loader.tsx package.json package-lock.json
git rm components/visuals/particle-field.tsx
git commit -m "feat: add GSAP ScrollTrigger-driven 3D cinematic scene engine"
```

---

### Task 4: Rebuild Hero section

**Mandatory tooling:** `frontend-design`, `motion-design`, `tailwind-patterns`, `ui-design-system`, `ui-ux-pro-max` skills; `shadcn` MCP consulted before any new primitive.

**Files:**
- Modify: `components/sections/hero.tsx`
- Modify: `app/page.tsx` (mount `<ScrollSceneLoader />` once, at the top, remove any direct `ParticleField` usage)

**Interfaces:**
- Consumes: Task 1's Hero copy strings, Task 2's display type tokens, Task 3's `ScrollSceneLoader` (mounted once in `app/page.tsx`, not inside `hero.tsx`) and the `#hero` section `id` contract.
- Produces: `<section id="hero">` — the anchor Task 3's ScrollTrigger targets.

- [ ] **Step 1:** Read Task 1's content spec for the finalized Hero headline/subhead. Read the current `components/sections/hero.tsx` for the existing WhatsAppCta placement, entrance animation pattern (`usePrefersReducedMotion`/`motionKey`), and mouse-parallax logic to preserve/adapt rather than rewrite from scratch.

- [ ] **Step 2:** Update the headline to use the new larger display scale (Task 2's `text-display-xl`-equivalent utility), remove any direct `<ParticleField />`/crosshair-image markup now superseded by the persistent `ScrollScene`, and give the section `id="hero"`. Keep `WhatsAppCta` above the fold, unchanged behavior.

- [ ] **Step 3:** In `app/page.tsx`, render `<ScrollSceneLoader />` once as the first child (fixed/absolute, behind content) before the sections list, and remove the old `<ParticleField />` mount if it lived in `hero.tsx` or `app/page.tsx` directly.

- [ ] **Step 4:** Verify in-browser: Hero renders with the new headline scale, the persistent 3D scene is visible behind it, WhatsApp CTA still opens the correct link, `prefers-reduced-motion` still fully suppresses Hero's own entrance animation (independent of the 3D scene's own reduced-motion handling from Task 3).

- [ ] **Step 5: Commit**
```bash
git add components/sections/hero.tsx app/page.tsx
git commit -m "feat: rebuild Hero with new display scale and persistent 3D scene"
```

---

### Task 5: New Problema section

**Mandatory tooling:** `frontend-design`, `motion-design`, `tailwind-patterns`, `ui-design-system`, `ui-ux-pro-max` skills; `shadcn` MCP consulted before any new primitive.

**Files:**
- Create: `components/sections/problema.tsx`
- Modify: `app/page.tsx` (insert `<Problema />` between `<Hero />` and `<Services />`)

**Interfaces:**
- Consumes: Task 1's Problema copy, `usePrefersReducedMotion` hook, Task 3's `#problema` `id` contract.
- Produces: `<section id="problema">`.

- [ ] **Step 1:** Read Task 1's content spec for the Problema copy (1-2 lines naming the pain). Read `components/sections/trust.tsx` as the closest structural precedent for a short, focused section (not a card grid).

- [ ] **Step 2:** Build `components/sections/problema.tsx` (`"use client"`) as a short, high-impact section — `id="problema"`, large statement-style copy (reuse `motion-design`-guided timing consistent with Hero/Trust), `usePrefersReducedMotion`/`motionKey` pattern for its entrance. No CTA in this section (tension-building only, the CTA comes later).

- [ ] **Step 3:** Wire into `app/page.tsx` between `<Hero />` and `<Services />`.

- [ ] **Step 4:** Verify in-browser: section renders, entrance animation respects reduced-motion, no "n8n" wording, scroll transition from Hero feels intentional (visually distinct, not a copy of Hero's layout).

- [ ] **Step 5: Commit**
```bash
git add components/sections/problema.tsx app/page.tsx
git commit -m "feat: add Problema section"
```

---

### Task 6: Restyle Serviços section

**Mandatory tooling:** `frontend-design`, `motion-design`, `tailwind-patterns`, `ui-design-system`, `ui-ux-pro-max` skills; `shadcn` MCP consulted before any new primitive.

**Files:**
- Modify: `components/sections/services.tsx`

**Interfaces:**
- Consumes: existing service copy (unchanged unless Task 1 flagged a revision), Task 2's new tokens, Task 3's `#servicos` `id` contract (already present per Milestone 3 — verify, don't duplicate).

- [ ] **Step 1:** Read the current `components/sections/services.tsx` in full (card grid, `Service`/`Organization` JSON-LD block, icon usage). Confirm its section already has `id="servicos"` (per Milestone 3/5's anchor links) — if not, add it.

- [ ] **Step 2:** Apply the visual system evolution (Task 2 tokens: e.g. subtle `border-glow`/`bg-ink-deep` card treatment replacing the current flat card background where it improves depth, per `frontend-design`/`ui-design-system` guidance) without changing card copy or the existing JSON-LD block. Keep the 3-card structure — do not add/remove services.

- [ ] **Step 3:** Verify in-browser: all 3 service cards render with the refreshed visual treatment, existing JSON-LD is untouched (view source / inspect script tag), anchor link `#servicos` still resolves correctly from the footer nav.

- [ ] **Step 4: Commit**
```bash
git add components/sections/services.tsx
git commit -m "feat: restyle Services section with new visual tokens"
```

---

### Task 7: Restyle Como funciona (Trust) section

**Mandatory tooling:** `frontend-design`, `motion-design`, `tailwind-patterns`, `ui-design-system`, `ui-ux-pro-max` skills; `shadcn` MCP consulted before any new primitive.

**Files:**
- Modify: `components/sections/trust.tsx`

**Interfaces:**
- Consumes: existing "Como funciona" copy (unchanged unless Task 1 flagged a revision), Task 2's new tokens, Task 3's `#como-funciona` `id` contract (already present — verify).

- [ ] **Step 1:** Read the current `components/sections/trust.tsx` (numbered `<ol>` steps, dashed dividers, signal-colored badges). Confirm `id="como-funciona"` is present.

- [ ] **Step 2:** Apply the visual system evolution consistent with Task 6's Services refresh (shared token usage, not a divergent treatment) per `frontend-design`/`ui-design-system`. Keep the semantic `<ol>/<li>` structure (accessibility fix from the earlier cross-milestone review — do not regress it).

- [ ] **Step 3:** Verify in-browser: steps render correctly, list semantics intact (inspect DOM — real `<ol>/<li>`, not `div`s), anchor link `#como-funciona` still resolves from the footer nav.

- [ ] **Step 4: Commit**
```bash
git add components/sections/trust.tsx
git commit -m "feat: restyle Como funciona section with new visual tokens"
```

---

### Task 8: New Prova/Resultados section

**Mandatory tooling:** `frontend-design`, `motion-design`, `tailwind-patterns`, `ui-design-system`, `ui-ux-pro-max` skills; `shadcn` MCP consulted before any new primitive.

**Files:**
- Create: `components/sections/prova.tsx`
- Modify: `app/page.tsx` (insert `<Prova />` between `<Trust />` and `<Faq />`)

**Interfaces:**
- Consumes: Task 1's Prova/Resultados copy, `usePrefersReducedMotion` hook, Task 3's `#resultados` `id` contract.
- Produces: `<section id="resultados">`.

- [ ] **Step 1:** Read Task 1's content spec for the Prova/Resultados copy — confirm it contains no fabricated testimonials/logos/numbers (hard constraint). Read `components/sections/trust.tsx` as structural precedent.

- [ ] **Step 2:** Build `components/sections/prova.tsx` (`"use client"`) — `id="resultados"`, honest trust-signal content (what happens after contact, response-time framing, human+AI positioning), `usePrefersReducedMotion`/`motionKey` entrance pattern consistent with the rest of the page.

- [ ] **Step 3:** Wire into `app/page.tsx` between `<Trust />` and `<Faq />` (Task 9 creates `<Faq />`; if Task 8 runs first, insert after `<Trust />` at the end of the current list and Task 9 will insert itself before `<FinalCta />`).

- [ ] **Step 4:** Verify in-browser: section renders, no fabricated claims, entrance animation respects reduced-motion.

- [ ] **Step 5: Commit**
```bash
git add components/sections/prova.tsx app/page.tsx
git commit -m "feat: add Prova/Resultados section"
```

---

### Task 9: New FAQ section + FAQPage schema

**Mandatory tooling:** `frontend-design`, `motion-design`, `tailwind-patterns`, `ui-design-system`, `ui-ux-pro-max`, `schema` skills; `shadcn` MCP consulted for the accordion primitive (use shadcn's `accordion` component rather than hand-rolling disclosure widgets).

**Files:**
- Create: `components/sections/faq.tsx`
- Modify: `app/page.tsx` (insert `<Faq />` between `<Prova />` and `<FinalCta />`)

**Interfaces:**
- Consumes: Task 1's 8 FAQ Q&A pairs (verbatim), `usePrefersReducedMotion` hook, Task 3's `#faq` `id` contract.
- Produces: `<section id="faq">` containing a `<script type="application/ld+json">` `FAQPage` block whose `mainEntity[].name`/`acceptedAnswer.text` match the visible accordion text exactly (schema markup must mirror visible content, per Task 1 Step 4's constraint).

- [ ] **Step 1:** Query the `shadcn` MCP for the `accordion` component; add it via the shadcn CLI/MCP flow (matches how `card` was added in Milestone 3) if not already present in `components/ui/`.

- [ ] **Step 2:** Build `components/sections/faq.tsx` (`"use client"`) — `id="faq"`, an `<h2>` heading, the shadcn `Accordion` (type `"single"`, `collapsible`) with 8 `AccordionItem`s using Task 1's exact question/answer strings, `usePrefersReducedMotion`/`motionKey` entrance pattern for the section's own reveal (independent of the accordion's own open/close interaction, which shadcn already animates accessibly).

- [ ] **Step 3:** Add a `FAQPage` JSON-LD `<script type="application/ld+json" dangerouslySetInnerHTML>` block (same static-data-only pattern already used safely in `services.tsx`'s `Service`/`Organization` block) with `mainEntity` built from the same 8 Q&A pairs — no separate copy of the text, derive both the visible accordion and the JSON-LD from one local array of `{ question, answer }` so they cannot drift out of sync.

- [ ] **Step 4:** Wire into `app/page.tsx` between `<Prova />` and `<FinalCta />`.

- [ ] **Step 5:** Verify in-browser: accordion opens/closes correctly, keyboard-navigable (Tab + Enter/Space per shadcn's built-in a11y), JSON-LD validates as well-formed JSON (paste into a JSON linter or `JSON.parse` in devtools console) and its text matches the rendered accordion exactly, no "n8n" wording.

- [ ] **Step 6: Commit**
```bash
git add components/sections/faq.tsx app/page.tsx components/ui/accordion.tsx
git commit -m "feat: add FAQ section with FAQPage schema"
```

---

### Task 10: Restyle CTA final + footer refresh, finalize section order

**Mandatory tooling:** `frontend-design`, `motion-design`, `tailwind-patterns`, `ui-design-system`, `ui-ux-pro-max` skills.

**Files:**
- Modify: `components/sections/final-cta.tsx`
- Modify: `components/layout/site-footer.tsx`
- Modify: `app/page.tsx`

**Interfaces:**
- Consumes: Task 1's CTA copy revisions (if any), Task 2's new tokens, Task 3's `#contato` `id` contract (already present — verify).

- [ ] **Step 1:** Read the current `components/sections/final-cta.tsx`/`components/layout/site-footer.tsx`. Confirm `id="contato"` on the CTA section.

- [ ] **Step 2:** Apply the visual system evolution to the closing CTA card (Task 2 tokens — this is the "visual payoff" moment per the design spec's scene table, so the card treatment should feel like the strongest visual moment on the page, not a repeat of earlier cards) and a light footer refresh (typography/spacing only — the footer's existing 2 nav links stay, no new links).

- [ ] **Step 3:** Finalize `app/page.tsx`'s full section order end-to-end:
```tsx
import { ScrollSceneLoader } from "@/components/visuals/scroll-scene-loader";
import { Hero } from "@/components/sections/hero";
import { Problema } from "@/components/sections/problema";
import { Services } from "@/components/sections/services";
import { Trust } from "@/components/sections/trust";
import { Prova } from "@/components/sections/prova";
import { Faq } from "@/components/sections/faq";
import { FinalCta } from "@/components/sections/final-cta";

export default function Home() {
  return (
    <>
      <ScrollSceneLoader />
      <Hero />
      <Problema />
      <Services />
      <Trust />
      <Prova />
      <Faq />
      <FinalCta />
    </>
  );
}
```

- [ ] **Step 4:** Verify in-browser, full page scroll top to bottom: Hero → Problema → Serviços → Como funciona → Resultados → FAQ → CTA final → Footer flows logically, the 3D scene visibly changes state across each section boundary, WhatsApp CTA works in both Hero and Final CTA, no horizontal scroll at 360px, `npm run build` clean.

- [ ] **Step 5: Commit**
```bash
git add components/sections/final-cta.tsx components/layout/site-footer.tsx app/page.tsx
git commit -m "feat: restyle final CTA, refresh footer, finalize full redesign section order"
```

---

### Task 11: SEO technical pass

**Mandatory tooling:** `seo-fundamentals`, `seo-optimizer`, `seo-audit`, `ai-seo`, `schema`, `site-architecture` skills; `seo-analyzer` agent.

**Files:**
- Modify: `app/layout.tsx`
- Create: `app/sitemap.ts`
- Create: `app/robots.ts`
- Modify: `components/sections/services.tsx` (Organization/Service JSON-LD `url` field, if it hardcodes the placeholder domain — align with Task 1's confirmed placeholder)

**Interfaces:**
- Consumes: Task 1's finalized `<title>`/meta description/OG copy.

- [ ] **Step 1:** Update `app/layout.tsx`'s `export const metadata` using the Next.js Metadata API: `title` (with a template if useful), `description`, `openGraph` (title/description/type/locale `pt_BR`), `twitter` (`summary_large_image` card), and `alternates.canonical` pointing at the placeholder domain from Task 1 — using `seo-fundamentals`/`seo-optimizer` guidance for field completeness.

- [ ] **Step 2:** Create `app/sitemap.ts` (Next.js file-convention sitemap, `MetadataRoute.Sitemap` return type) listing the single page URL (root) with `lastModified`. Create `app/robots.ts` (`MetadataRoute.Robots`) allowing all crawlers and pointing `sitemap` at the sitemap URL — both using the same placeholder domain.

- [ ] **Step 3:** Using `site-architecture` and `ai-seo`, audit the full rendered page's heading hierarchy (exactly one `<h1>` in Hero, ordered `<h2>`/`<h3>` per section, no skipped levels) — fix any section component found to violate this.

- [ ] **Step 4:** Dispatch the `seo-analyzer` agent against the full page (all section files + `app/layout.tsx` + the new sitemap/robots files) for a structured technical SEO check; using `seo-audit`, confirm the `Service`/`Organization` JSON-LD (Milestone 3) and the new `FAQPage` JSON-LD (Task 9) are both present, well-formed, and internally consistent (same organization name/domain placeholder across both blocks).

- [ ] **Step 5:** Fix any findings directly. Verify: `npm run build` clean, visiting `/sitemap.xml` and `/robots.txt` on the dev server returns valid output.

- [ ] **Step 6: Commit**
```bash
git add app/layout.tsx app/sitemap.ts app/robots.ts components/sections/services.tsx
git commit -m "feat: complete SEO technical pass (metadata, sitemap, robots, heading audit)"
```

---

### Task 12: Accessibility & performance QA pass

**Mandatory tooling:** `web-design-guidelines` skill; `accessibility-tester` agent; `web-performance-optimization` skill.

- [ ] **Step 1:** Dispatch the `accessibility-tester` agent against the full redesigned page (all 8 sections + footer) for a structured WCAG 2.2 pass: contrast (every new token from Task 2 against every background it's used on, including the new `bg-ink-deep`/`text-glow` combinations), keyboard/focus (FAQ accordion, WhatsApp CTAs, footer nav), reduced-motion (toggle the OS/browser setting and confirm zero animation on the 3D scene and every section), and screen-reader reading order across the new 8-section structure.

- [ ] **Step 2:** Run the `web-design-guidelines` skill against the same full page and cross-check disagreements by re-checking directly in-browser.

- [ ] **Step 3:** Using `web-performance-optimization`, check the 3D scene's runtime cost: confirm the mobile particle-count cap (Task 3 Step 5) actually applies at a 375px viewport, confirm `ScrollSceneLoader`'s dynamic import doesn't block Hero's first paint (check the Network/Performance panel — Hero content should be visible before the WebGL bundle finishes loading), and confirm no memory leak from repeated mount/unmount if the page is navigated away and back (not applicable for a single-page site, but verify no runaway `requestAnimationFrame` loop persists after unmount by checking devtools' performance monitor).

- [ ] **Step 4:** Fix any Critical/Important findings directly. Commit if changes were made:
```bash
git commit -m "fix: redesign accessibility and performance QA fixes"
```

---

### Task 13: Design quality review pass

**Mandatory tooling:** `ui-designer` agent, `ui-ux-designer` agent, `screenshot-ui-analyzer` agent, `web-design-reviewer` command, `screenshot` skill.

- [ ] **Step 1:** Use the `screenshot` skill to capture mobile (360px), tablet (768px), and desktop (1280px+) screenshots of every section (8 sections + footer) at both a mid-scroll and settled state, to feed the tools below.

- [ ] **Step 2:** Dispatch the `ui-designer` agent to evaluate the whole redesigned page against `docs/plans/2026-07-24-total-redesign-design.md`, the brand book, and the "spectacular first glance / cinematográfico e futurista" brief directly from the user's original request — does it actually feel like a step-change from the previous design, not an incremental polish.

- [ ] **Step 3:** Dispatch the `ui-ux-designer` agent for a second, UX-flow-focused pass (does the 3D storytelling aid or distract from comprehension, is the FAQ discoverable, is the CTA still clearly the primary action despite the visual spectacle). Run the `web-design-reviewer` command and the `screenshot-ui-analyzer` agent against the Step 1 screenshots for layout/spacing issues a code-only review would miss.

- [ ] **Step 4:** Triage findings across all four: fix anything Critical/Important directly, respecting the Global Constraints (no new colors outside Task 2's additive tokens, no copy rewrites outside Task 1's spec — flag any tool suggestion that would violate either rather than silently applying it). Record Minor polish suggestions even if not applied.

- [ ] **Step 5:** Commit if changes were made:
```bash
git commit -m "fix: redesign design-quality review polish"
```

---

### Task 14: Whole-redesign review pass

**Mandatory tooling:** `code-reviewer`, `security-auditor`, `unused-code-cleaner`, `seo-specialist` agents; final whole-page `accessibility-tester` pass; `systematic-debugging` skill for any non-trivial fix.

- [ ] **Step 1:** Dispatch `code-reviewer` against the full diff of this plan (all files touched across Tasks 1-13) for correctness/quality/TypeScript consistency; `security-auditor` for the new dependency (`gsap`) and any new `dangerouslySetInnerHTML` usage (the FAQ JSON-LD block); `unused-code-cleaner` to confirm `particle-field.tsx`'s removal left no dangling imports/types and no other dead code was introduced; `seo-specialist` for a final holistic SEO check across metadata, sitemap, robots, and both JSON-LD blocks together.

- [ ] **Step 2:** Run `accessibility-tester` once more at the full, final whole-page level (now that every task's changes are integrated) to catch any cross-section/cross-task issue earlier component-level passes couldn't see.

- [ ] **Step 3:** Fix any findings, root-cause-first per `systematic-debugging` if non-trivial. Commit fixes if needed:
```bash
git commit -m "fix: total redesign whole-branch review fixes"
```

- [ ] **Step 4:** Final verification: `npm run lint` (0 problems), `npm run build` (clean).

---

## Definition of done

- `app/page.tsx` renders the full new section order: Hero → Problema → Serviços → Como funciona → Resultados → FAQ → CTA final → Footer, with the persistent `ScrollSceneLoader` mounted once.
- The 3D scene visibly morphs across all 7 states tied to scroll position, with a correct static fallback under `prefers-reduced-motion`.
- FAQ section renders 8 real Q&A pairs with a matching `FAQPage` JSON-LD block, keyboard-accessible accordion.
- `app/sitemap.ts`/`app/robots.ts` exist and resolve; `app/layout.tsx` has complete Metadata API coverage (title, description, OG, Twitter, canonical).
- No mention of "n8n" or automation tooling anywhere in copy, comments, or commit messages.
- No forms, login, or second contact channel introduced anywhere.
- No fabricated testimonials/logos/statistics in the Prova/Resultados section.
- `npm run lint` reports 0 problems; `npm run build` passes cleanly.
- Mobile (360px), tablet (768px), and desktop (1280px+) all verified in-browser, no horizontal scroll, no contrast/accessibility regressions, 3D scene performance acceptable on the mobile particle-count cap.
- All 14 tasks' mandatory tooling actually invoked (not skipped) — see the "Mandatory design/SEO/psychology tooling" section above.
- `docs/PLAN.md` updated to reflect this redesign initiative (superseding the prior page composition) ahead of Milestone 6, once merged.
