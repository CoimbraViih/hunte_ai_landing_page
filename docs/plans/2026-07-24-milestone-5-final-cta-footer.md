# Milestone 5 — Final CTA & Footer Implementation Plan

> **For Claude:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development to implement this plan task-by-task.

**Goal:** Add a closing CTA section (`components/sections/final-cta.tsx`) repeating the WhatsApp contact path, right after Trust, and expand `SiteFooter` with 2 real nav links (`#servicos`, `#como-funciona`) — no dead links, no new sections, no second contact channel.

**Architecture:** One new component, `components/sections/final-cta.tsx` (client component — `whileInView` + `prefers-reduced-motion`, same pattern as `hero.tsx`/`trust.tsx`), rendered in `app/page.tsx` right after `<Trust />`. One modified component, `components/layout/site-footer.tsx` (adds a `<nav>` block; stays a server component — no client-only behavior needed for two anchor links). No new dependencies. No changes to `WhatsAppCta`, `lib/whatsapp.ts`, `SiteHeader`, `ParticleField`, `Hero`, `Services`, or `Trust`.

**Tech Stack:** Next.js App Router, React, TypeScript, Tailwind CSS v4, framer-motion (existing dependency).

**Design reference:** `docs/plans/2026-07-24-milestone-5-final-cta-footer-design.md` — read in full before starting; it has the layout/copy/motion spec and the brand source (`brand/hunter-ai-landing.html#contato`) this content is adapted from.

**Note on process:** No test runner in this project. Verification is manual: `npm run dev` + browser check, `npm run build` at the end.

## Mandatory design tooling (project `.claude/` skills, agents, commands) — REQUIRED FOR ALL TASKS

Per explicit user instruction, **every task below must use all of this project's relevant `.claude/` design skills, agents, and commands — not treated as optional, not selectively skipped.** Reviewed against the full `.claude/` inventory and mapped per task:

- **Content (Task 1):** `copywriting`, `copy-editing` skills.
- **Build (Task 2):** `frontend-design`, `motion-design`, `tailwind-patterns`, `ui-design-system`, `ui-ux-pro-max` skills; `shadcn` MCP consulted (no new primitive needed here, but checked before hand-rolling the card/nav markup, per `docs/CLAUDE.md`).
- **Accessibility QA (Task 3):** `web-design-guidelines` skill; `accessibility-tester` agent.
- **Design quality review (Task 4):** `ui-designer` agent; `web-design-reviewer` command; `screenshot-ui-analyzer` agent; `screenshot` skill (capture the screenshots these two consume).
- **Whole-branch final review (Task 5):** `code-reviewer` agent (correctness/quality), `security-auditor` agent (new link surface, footer markup), `unused-code-cleaner` agent (no leftover dead code from the footer restructure), `seo-specialist` agent (footer nav links are new crawlable internal links — worth a quick check), `accessibility-tester` agent (second, whole-page-context pass).
- **Explicitly out of scope, with reason (carried over from Milestone 4's own reasoning, still applies):** `gsap-*`/`threejs-*` skills — no WebGL/choreography need beyond framer-motion's existing `whileInView` stagger. `text-to-lottie` — no Lottie asset needed. `design-dna` — no new visual reference being translated (brand book/reference HTML already directly consulted). `ui-ux-designer` agent — functionally overlaps `ui-designer` + `web-design-reviewer`, already both used in Task 4.

## Global Constraints (binding — copy into every task/subagent dispatch)

- Colors: only `bg-ink` (`#0A0F0D`), `text-signal`/`bg-signal`/`border-signal` (`#2EE6A0`), `text-amber` (`#FFB23E`), and existing zinc/white neutrals. No new colors, no gradients beyond the single `signal`-tinted radial glow described in the design doc.
- No mention of "n8n" or any automation-tool name anywhere in copy, comments, or commit messages.
- No contact form, email capture, `mailto:` link, or second WhatsApp/contact link in the footer — the only interactive contact affordance per section stays the single `WhatsAppCta`.
- Footer links only to anchors that exist in the DOM today: `#servicos`, `#como-funciona`. Do not port `#problema`/`#resultados`/`#faq` from the brand reference — those sections don't exist in this build.
- `SiteHeader` is out of scope for this milestone — no nav links added there.
- All scroll-triggered entrance animation MUST be skipped (render final state immediately) when `window.matchMedia("(prefers-reduced-motion: reduce)").matches` is `true`.

---

### Task 1: Content & copy pass

**Mandatory tooling:** the `copywriting` skill and the `copy-editing` skill MUST both be invoked while producing this task's output.

**Files:**
- Create: `docs/plans/2026-07-24-milestone-5-content-spec.md`

**Step 1:** Take the working-draft copy from `docs/plans/2026-07-24-milestone-5-final-cta-footer-design.md` (eyebrow, `h2`, lede, micro-copy, footer nav labels — sourced from `brand/hunter-ai-landing.html#contato`) through a real copy pass:
- Use the `copywriting` skill to check the copy lands as a genuine closing CTA — urgency without being pushy, consistent with the voice established in Hero/Services/Trust (read all three for tone reference).
- Use the `copy-editing` skill to proofread the result: pt-BR grammar/punctuation, no filler, no line that would wrap awkwardly at the card's `max-w-xl` lede width.
- Hard constraint carried over from `docs/CLAUDE.md`: no mention of "n8n" or any automation-tool name.

**Step 2:** Write `docs/plans/2026-07-24-milestone-5-content-spec.md` containing the finalized exact copy strings (eyebrow, `h2`, lede, micro-copy, footer nav labels — verbatim, ready to paste into JSX) and a short rationale note for any change from the design doc's working draft.

**Step 3:** Commit:
```bash
git add docs/plans/2026-07-24-milestone-5-content-spec.md
git commit -m "docs: finalize final-CTA and footer nav copy"
```

---

### Task 2: Build the `FinalCta` section and update `SiteFooter`

**Mandatory tooling:** the `frontend-design` skill (visual quality/layout execution), the `motion-design` skill (entrance timing/easing), the `tailwind-patterns` skill (utility structure/consistency), and the `ui-design-system` and `ui-ux-pro-max` skills (design-system/token consistency with Hero/Services/Trust) MUST all be used. Consult the `shadcn` MCP before hand-rolling the card/nav markup to confirm no existing primitive fits better than a plain `div`/`nav`.

**Files:**
- Create: `components/sections/final-cta.tsx`
- Modify: `components/layout/site-footer.tsx`
- Modify: `app/page.tsx`

**Step 1:** Read `docs/plans/2026-07-24-milestone-5-content-spec.md` (Task 1's output) first — it has the exact, final copy strings. Do not re-draft copy in this task.

**Step 2:** Build `components/sections/final-cta.tsx` as a client component (`"use client"`) per the design doc's Layout section:
- `<section id="contato" className="scroll-mt-24 bg-ink py-24 sm:py-32">` → `<div className="mx-auto max-w-4xl px-6">`.
- Card: `relative overflow-hidden rounded-3xl border border-signal/15 bg-white/[0.02] px-6 py-11 text-center sm:px-16 sm:py-16`, with an absolutely-positioned radial-glow `div` (`pointer-events-none`, `signal`-tinted, matching `.cta-box::before` from `brand/hunter-ai-landing.html`) behind a `relative z-10` content stack.
- Content stack: eyebrow (reuse the exact eyebrow markup/classes already used in `hero.tsx`/`services.tsx`/`trust.tsx` — don't invent a new treatment) → `h2` (`font-display text-3xl font-semibold tracking-tight text-zinc-50 sm:text-4xl`) → lede (`font-body text-base text-zinc-400 sm:text-lg mt-4 mx-auto max-w-xl`) → `<WhatsAppCta />` (`mt-9`) → micro-copy (`font-body text-xs text-zinc-400 mt-4`).
- Exact copy per the content spec.

**Step 3:** **Reduced-motion + entrance animation:** reuse the exact pattern from `components/sections/trust.tsx`/`hero.tsx` — `useLayoutEffect` reading `window.matchMedia("(prefers-reduced-motion: reduce)")` into state, subscribed to its `change` event. Wrap the content stack in framer-motion (`motion.div` with `variants`, `initial={prefersReducedMotion ? false : "hidden"}`, `whileInView="visible"`, `viewport={{ once: true, amount: 0.3 }}`), staggering top-to-bottom — use the `motion-design` skill to pick stagger delay/easing consistent with the rest of the page.

**Step 4:** Update `components/layout/site-footer.tsx`: restructure the existing flex row into 3 blocks (brand mark unchanged → new `<nav>` with `Serviços` (`href="#servicos"`) and `Como funciona` (`href="#como-funciona"`), `font-body text-sm text-zinc-400 transition-colors hover:text-zinc-50`, `gap-6` between links → copyright unchanged). Keep the existing mobile stacking behavior (centered column), nav block placed between brand and copyright. No client-side state needed — plain anchor `<a>` tags, component stays a server component.

**Step 5:** Wire into `app/page.tsx`:
```tsx
import { Hero } from "@/components/sections/hero";
import { Services } from "@/components/sections/services";
import { Trust } from "@/components/sections/trust";
import { FinalCta } from "@/components/sections/final-cta";

export default function Home() {
  return (
    <>
      <Hero />
      <Services />
      <Trust />
      <FinalCta />
    </>
  );
}
```

**Step 6:** Run `npm run dev` and check in-browser (use the `screenshot` skill to capture mobile 360px and desktop 1280px+ views for the record — these feed Task 4):
- Scrolling from Trust into Final CTA triggers the entrance animation once.
- Card renders correctly, glow is subtle (not overpowering), copy matches the content spec exactly.
- `WhatsAppCta` inside the card opens the correct `wa.me` link.
- Footer's 2 nav links scroll to `#servicos`/`#como-funciona` correctly, no layout jump.
- Mobile (360px): no horizontal scroll, card padding doesn't overflow, footer stacks centered with nav links wrapping cleanly if needed.
- Desktop (1280px+): card stays centered, footer row doesn't feel cramped.
- Toggle `prefers-reduced-motion: reduce` and reload/re-scroll: content appears immediately, no animation.
- Confirm no "n8n"/automation-tool wording anywhere in rendered copy.
- `npm run build`: clean, no type/lint errors.

**Step 7:** Commit:
```bash
git add components/sections/final-cta.tsx components/layout/site-footer.tsx app/page.tsx
git commit -m "feat: add final CTA section and footer nav links"
```

---

### Task 2.5: Fix pre-existing reduced-motion bug in `hero.tsx`/`trust.tsx` (added mid-milestone, user-approved)

**Why this task exists:** while building Task 2, the implementer discovered that the `useState`+`useLayoutEffect`+`matchMedia` reduced-motion pattern already shipped in `hero.tsx` (Milestone 2) and `trust.tsx` (Milestone 4) does not actually suppress the entrance animation for `prefers-reduced-motion: reduce` users — Framer Motion only evaluates the `initial` prop at first mount, and the same-tick `useLayoutEffect` state flip doesn't retroactively correct it. `final-cta.tsx` (this milestone) shipped with a `key`-remount fix for the same pattern. The task reviewer independently confirmed the bug is real in both files. The user was asked and approved fixing it now, in this branch, rather than deferring to Milestone 6.

**Mandatory tooling:** none of this project's design skills apply (this is a pure logic/correctness fix, no visual/copy change) — `systematic-debugging` principles (root-cause fix, not a patch) apply instead.

**Files:**
- Create: `hooks/use-prefers-reduced-motion.ts`
- Modify: `components/sections/hero.tsx`, `components/sections/trust.tsx`, `components/sections/final-cta.tsx`

**Step 1:** Extract the reduced-motion detection + remount-key logic (currently duplicated 3 times: `hero.tsx`, `trust.tsx`, `final-cta.tsx`) into a shared hook `hooks/use-prefers-reduced-motion.ts`:
```ts
"use client";

import { useLayoutEffect, useState } from "react";

/**
 * Framer Motion only evaluates a `motion` element's `initial` prop at first
 * mount. Reading `prefers-reduced-motion` via useState+useLayoutEffect alone
 * is not enough: the state flip lands on a second render, too late for
 * Framer Motion to retroactively apply it. Callers must spread `motionKey`
 * onto the outermost animated element's `key` prop to force a clean remount
 * the instant the media query is known (still pre-paint), so `initial` is
 * evaluated fresh with the correct value.
 */
export function usePrefersReducedMotion() {
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  useLayoutEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");

    function handleChange() {
      setPrefersReducedMotion(media.matches);
    }

    handleChange();
    media.addEventListener("change", handleChange);
    return () => media.removeEventListener("change", handleChange);
  }, []);

  const motionKey = prefersReducedMotion ? "reduced-motion" : "motion";

  return { prefersReducedMotion, motionKey };
}
```
(Exact implementation left to the implementer's judgment on naming/shape as long as the behavior and the doc-comment's explanation are preserved — the comment matters, it's the non-obvious "why.")

**Step 2:** Update `hero.tsx`: replace its inline `useState`/`useLayoutEffect` reduced-motion block with `const { prefersReducedMotion, motionKey } = usePrefersReducedMotion();`, and add `key={motionKey}` to the outermost `motion.div` (the one with `initial={prefersReducedMotion ? false : "hidden"}` / `animate="visible"`). Do not touch the parallax `useEffect`/`useRef` logic — that's unrelated and already correctly gated on `prefersReducedMotion`.

**Step 3:** Update `trust.tsx`: same replacement. Note `trust.tsx` has **two** separately-animated `motion` elements (header `motion.div`, list `motion.ol`) — both need `key={motionKey}` (they can share the same `motionKey` value; each remounts independently since they're different elements).

**Step 4:** Update `final-cta.tsx`: replace its now-duplicated inline block (added in Task 2) with the same shared hook, keeping its existing `key`/`initial` usage otherwise unchanged.

**Step 5:** Verify in-browser: toggle `prefers-reduced-motion: reduce` (DevTools rendering emulation) and reload, then scroll through Hero → Services → Trust → Final CTA. All animated content must render in its final position immediately, with zero fade/slide/stagger, on all three components. Toggle back off and confirm normal entrance animations still play correctly on all three (no regression). `npm run build` clean.

**Step 6:** Commit:
```bash
git add hooks/use-prefers-reduced-motion.ts components/sections/hero.tsx components/sections/trust.tsx components/sections/final-cta.tsx
git commit -m "fix: reduced-motion not fully suppressing entrance animation on mount"
```

---

### Task 3: Accessibility & visual QA pass

**Mandatory tooling:** the `web-design-guidelines` skill and the `accessibility-tester` agent MUST both be used for this pass, in addition to the manual checks below.

**Step 1:** Dispatch the `accessibility-tester` agent against `components/sections/final-cta.tsx` and `components/layout/site-footer.tsx` (and the rendered sections in-browser) for a structured WCAG 2.2 pass: contrast (card text and glow background, footer link text in default/hover states, all against `bg-ink`/card background), heading hierarchy (`h2` for the CTA section, still only one `h1` on the page), keyboard/focus (footer nav links and the `WhatsAppCta` inside the card must have visible focus states and a sane tab order), and screen-reader reading order (eyebrow → heading → lede → CTA → micro-copy; footer: brand → nav → copyright).

**Step 2:** Run the `web-design-guidelines` skill against the same sections and cross-check its findings against the `accessibility-tester` agent's report — resolve any disagreement by re-checking directly in-browser rather than picking one report by default.

**Step 3:** Fix any issues found directly in `components/sections/final-cta.tsx`/`components/layout/site-footer.tsx`, then re-verify. Commit as:
```bash
git commit -m "fix: final CTA and footer accessibility nits"
```
(only if fixes are needed after Task 2's commit)

---

### Task 4: Design quality review (dedicated design-agent pass)

**Mandatory tooling:** dispatch the `ui-designer` agent and run the `web-design-reviewer` command against the shipped sections — this is in addition to, not a replacement for, Task 2's `frontend-design`/`motion-design`/`tailwind-patterns`/`ui-design-system`/`ui-ux-pro-max` usage during implementation. Use the `screenshot-ui-analyzer` agent on the Task 2 screenshots to cross-check the same layout/hierarchy findings from a second, independent angle.

**Step 1:** Have the `ui-designer` agent evaluate `components/sections/final-cta.tsx` and `components/layout/site-footer.tsx` (and the rendered page) against: `docs/plans/2026-07-24-milestone-5-final-cta-footer-design.md`, the brand book (`brand/hunter-ai-brandbook.html`, `brand/Hunter-AI-Brand-Book.pdf`), and how it reads as the page's closing moment next to the already-shipped Hero/Services/Trust — does the card read as a distinct, confident close rather than a repeat of the Hero; does the footer feel complete, not cluttered.

**Step 2:** Run the `web-design-reviewer` command over the same sections for a second, differently-framed pass, and have the `screenshot-ui-analyzer` agent review the Task 2 mobile/desktop screenshots specifically for layout/spacing issues a static image makes obvious (glow too strong/weak, card padding imbalance, footer nav/copyright crowding) that a code-only review could miss.

**Step 3:** Triage findings across all three: fix anything Critical/Important directly in the two components (colors/tokens/copy stay within this plan's Global Constraints and the Task 1 content spec — a design finding cannot introduce a new color or rewrite the approved copy; if any tool proposes either, that's a conflict to flag, not silently apply). Record Minor polish suggestions even if not applied.

**Step 4:** If any fix was applied, commit:
```bash
git commit -m "fix: final CTA and footer design review polish"
```

---

### Task 5: Whole-milestone review pass

**Mandatory tooling:** dispatch the `code-reviewer`, `security-auditor`, `unused-code-cleaner`, and `seo-specialist` agents against the full diff of this milestone (`components/sections/final-cta.tsx`, `components/layout/site-footer.tsx`, `app/page.tsx`), plus a second, whole-page-context `accessibility-tester` pass now that the page has 4 sections + footer.

**Step 1:** Dispatch `code-reviewer` for correctness/quality (component structure, TypeScript, consistency with the rest of `components/sections/`), `security-auditor` for the new link surface (footer anchors, `WhatsAppCta` reuse — confirm no new `dangerouslySetInnerHTML` or unsanitized href was introduced), `unused-code-cleaner` to confirm the footer restructure left no dead markup/props, and `seo-specialist` to sanity-check the new internal footer links (correct `href`s, no `nofollow`/`noindex` accidentally applied, anchor text is meaningful).

**Step 2:** Run `accessibility-tester` once more at the whole-page level (Hero → Services → Trust → Final CTA → Footer) to catch any cross-section issue Task 3's component-level pass couldn't see (e.g. duplicate landmark roles, skip-link still working now that a 4th section exists).

**Step 3:** Fix any findings, following root-cause-first per the `systematic-debugging` skill if anything is non-trivial. Commit fixes if needed:
```bash
git commit -m "fix: milestone 5 whole-branch review fixes"
```

**Step 4:** Final verification: `npm run lint` (0 problems) and `npm run build` (clean).

---

## Definition of done

- `components/sections/final-cta.tsx` exists, renders the closing CTA card with the `WhatsAppCta`, right after Trust.
- `components/layout/site-footer.tsx` includes working nav links to `#servicos` and `#como-funciona`, no dead links.
- Full page scroll flows logically: Hero → Services → Trust → Final CTA → Footer.
- Scroll entrance animation on the Final CTA matches Hero/Services/Trust's visual language and fully respects `prefers-reduced-motion`.
- `npm run build` passes cleanly; `npm run lint` reports 0 problems.
- No mention of "n8n" or automation tooling anywhere in either component.
- Mobile (360px) and desktop (1280px+) both verified in-browser, no horizontal scroll, no contrast/accessibility regressions.
- All five tasks' mandatory design tooling actually invoked (not skipped) — see task list and the "Mandatory design tooling" section above.
- `docs/PLAN.md` updated to mark Milestone 5 done with a "Delivered" summary and links to this plan + its design doc, once merged.
