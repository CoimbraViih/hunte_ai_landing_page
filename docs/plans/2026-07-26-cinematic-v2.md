# Cinematic v2 Redesign Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Push the already-cinematic Hunter.AI page further: a scripted Hero entrance sequence that hooks attention in the first ~10 seconds, real Three.js post-processing (bloom/vignette/chromatic aberration), up to 3 Higgsfield-generated depth images woven into the existing scene (never replacing the procedural particle system), and a copy pass — all applied together with the full relevant set of design/motion/copy skills, closed out by a parallel multi-agent audit.

**Architecture:** Extends the existing persistent `<Canvas>` scene (`components/visuals/scroll-scene.tsx`) with a one-time GSAP intro timeline (camera dolly-in) that runs before/alongside the existing 7-state ScrollTrigger morph, plus a `@react-three/postprocessing` `EffectComposer` layer. `components/sections/hero.tsx` gets a synced clip-path/scanline headline reveal timed off a shared constant. Higgsfield images are generated via the Higgsfield MCP directly (not through a subagent — the MCP tools aren't guaranteed available to a dispatched agent), saved to `public/images/`, and consumed via `next/image`.

**Tech Stack:** Next.js 16 App Router, React 19, TypeScript, Tailwind CSS v4, `@react-three/fiber` + `three` + `gsap`/`@gsap/react` (all already installed), `@react-three/postprocessing` (**new dependency — install in Task 3**), Higgsfield MCP (`generate_image`, `models_explore`).

**Design reference:** `docs/plans/2026-07-26-cinematic-v2-design.md` — read in full before starting any task.

**Note on process:** No test runner in this project. Verification is manual: `npm run dev` + browser check each task, `npm run lint`/`npm run build` at task boundaries, plus a `prefers-reduced-motion` emulation check on every task that touches motion.

## Global Constraints (binding — copy into every task/subagent dispatch)

- No forms, login, or backend calls. The only interactive contact affordance is `WhatsAppCta` / `lib/whatsapp.ts`'s `wa.me` link — do not add a second channel.
- Never mention "n8n" or any automation-tool name in copy, comments, alt text, or commit messages. Public copy always says "agentes de IA humanizados."
- Brand core preserved: `bg-ink`/`bg-ink-deep`, `text-signal`/`bg-signal`/`border-signal` (`#2EE6A0`), `text-amber` (`#FFB23E`), `text-glow`/`--color-glow` (`#ECFFF7`) stay as-is — reuse these existing tokens for the new bloom/scanline color, don't invent a new accent hue.
- Every animated element MUST fully respect `prefers-reduced-motion: reduce` via the existing shared hook `hooks/use-prefers-reduced-motion.ts` and the established `motionKey` remount pattern (see `hero.tsx`) — the new intro sequence and post-processing are no exception: reduced motion means the intro plays instantly (final resting frame shown immediately, no dolly, no wipe).
- No fabricated case studies, testimonials, names, logos, or statistics in any rewritten copy.
- Higgsfield spend is capped at 7 credits total (≤3 images at ~2 credits each via `nano_banana_pro`); do not call `generate_video` (not affordable) or exceed the 3-image budget without checking `get_cost` first.
- Generated images are a depth/texture layer behind or beside the procedural 3D scene — they never replace the particle system, and never appear as a raw unstyled `<img>` (always `next/image`, always real pt-BR `alt` text, never blocking LCP).
- `app/page.tsx`'s section order is unchanged: `Hero → Problema → Services → Trust → Prova → Faq → FinalCta`.

## Mandatory design/motion/copy tooling — REQUIRED FOR ALL TASKS

Per explicit user instruction, every task below must actually invoke all of its listed skills/agents, not treat them as optional:

- **Copy (Task 1):** `copywriting`, `marketing-psychology`, `copy-editing` skills.
- **Imagery (Task 2):** Higgsfield MCP (`models_explore`, `generate_image`); `design-dna` skill for prompt/art-direction consistency with the existing brand tokens.
- **Post-processing + shared motion constants (Task 3):** `threejs-postprocessing`, `threejs-materials`, `threejs-renderers`, `gsap-performance`, `motion-design` skills.
- **Hero intro camera sequence (Task 4):** `threejs-camera`, `threejs-animation`, `gsap-core`, `gsap-react`, `gsap-timeline`, `motion-design` skills.
- **Headline reveal (Task 5):** `frontend-design`, `motion-design`, `tailwind-patterns` skills.
- **Image integration (Task 6):** `frontend-design`, `tailwind-patterns`, `web-performance-optimization` skills.
- **Audit pass (Task 7):** `ui-ux-designer`, `accessibility-tester`, `web-design-reviewer`, `code-reviewer` agents/skills, dispatched in parallel.
- **Final QA (Task 8):** `webapp-testing` skill; `web-design-guidelines` skill for a last interface-guidelines pass.

---

### Task 1: Copy pass (content spec)

**Mandatory tooling:** `copywriting`, `marketing-psychology`, `copy-editing` skills.

**Files:**
- Create: `docs/plans/2026-07-26-cinematic-v2-content-spec.md`

**Interfaces:**
- Produces: the exact, final copy strings Tasks 5 and 6 paste verbatim — Hero eyebrow/headline/subhead, and any touched-up section intro lines for Problema/Serviços/Como funciona if the cinematic tone shift warrants it (existing FAQ/footer/legal copy is out of scope unless Task 7's audit flags a real issue).

- [ ] **Step 1:** Read the current copy in `components/sections/hero.tsx` (eyebrow "Sempre alerta. Sempre no alvo.", headline "Cada minuto de silêncio é uma venda indo embora.", subhead) and skim `problema.tsx`/`services.tsx`/`prova.tsx` for tone consistency.

- [ ] **Step 2:** Using `copywriting` + `marketing-psychology`, write a new Hero headline/subhead pass that reads more cinematic/futuristic (sharper, more "high-stakes present tense", leaning into the crosshair/sempre-alerta motif) while keeping every fact from `PRD.md` unchanged (no invented numbers, no claims about response time not already established elsewhere on the page). Keep pt-BR. Never mention n8n.

- [ ] **Step 3:** Run every new string through `copy-editing`: grammar, punctuation, no filler, reads well at both mobile and desktop line-wrap widths (headline is the longest, most wrap-sensitive string — check clause breaks).

- [ ] **Step 4:** Write `docs/plans/2026-07-26-cinematic-v2-content-spec.md` listing each finalized string labeled by destination ("Hero — eyebrow", "Hero — h1", "Hero — subhead", plus any other touched section labeled the same way).

- [ ] **Step 5: Commit**
```bash
git add docs/plans/2026-07-26-cinematic-v2-content-spec.md
git commit -m "docs: finalize cinematic v2 hero copy pass"
```

---

### Task 2: Higgsfield generated imagery

**Mandatory tooling:** Higgsfield MCP (`models_explore`, `generate_image`); `design-dna` skill.

**Execute this task inline (main session), not via a dispatched subagent** — it needs direct Higgsfield MCP tool access.

**Files:**
- Create: `public/images/hero-depth.png` (or `.jpg`, whichever the tool returns)
- Create: `public/images/services-panel.png`
- Modify: `docs/plans/2026-07-26-cinematic-v2-content-spec.md` (append an "Imagery" section)

**Interfaces:**
- Produces: two (max three) static image files under `public/images/`, plus documented `alt` text (pt-BR, no n8n mention) for each, consumed by Task 6.

- [ ] **Step 1:** Call `mcp__claude_ai_Higgsfield__models_explore` with `action: "recommend"`, `input: "text"`, `type: "image"`, goal: a dark abstract futuristic HUD/circuit/nebula texture — confirm `nano_banana_pro` (or the recommended equivalent) supports the aspect ratio needed for a full-bleed hero background (wide, e.g. `16:9` or custom width/height).

- [ ] **Step 2:** Using `design-dna`, write a prompt for the **hero depth texture** consistent with the existing brand: dark ink background (`#0A0F0D`/`#060907` tones), signal-green (`#2EE6A0`) and glow-white (`#ECFFF7`) accent linework, abstract HUD/circuit/nebula motif, no readable text/logos in the image, no human faces. Call `generate_image` with `get_cost: true` first to confirm ≤2 credits, then generate for real. Save the returned asset to `public/images/hero-depth.png`.

- [ ] **Step 3:** Repeat Step 2 for a **secondary section visual** — an abstract holographic panel/interface motif, same palette constraints, sized for use as a card/section background (not full-bleed). Save to `public/images/services-panel.png`.

- [ ] **Step 4:** Check `mcp__claude_ai_Higgsfield__balance` — confirm remaining credits. If ≥2 credits remain and one of the two images above didn't land well, spend the reserve on a regenerate; otherwise stop here (do not spend credits just because they're available).

- [ ] **Step 5:** Append an "Imagery" section to `docs/plans/2026-07-26-cinematic-v2-content-spec.md`: for each saved file, record the exact prompt used, the model, credits spent, and the finalized pt-BR `alt` text (e.g. `hero-depth.png` — alt: "Textura abstrata de circuitos e linhas de sinal em verde sobre fundo escuro").

- [ ] **Step 6: Commit**
```bash
git add public/images/hero-depth.png public/images/services-panel.png docs/plans/2026-07-26-cinematic-v2-content-spec.md
git commit -m "feat: add Higgsfield-generated depth imagery for hero and services"
```

---

### Task 3: Shared motion constants + post-processing engine

**Mandatory tooling:** `threejs-postprocessing`, `threejs-materials`, `threejs-renderers`, `gsap-performance`, `motion-design` skills.

**Files:**
- Create: `lib/motion-constants.ts`
- Modify: `components/visuals/scroll-scene.tsx`
- Modify: `package.json` (add `@react-three/postprocessing`)

**Interfaces:**
- Produces: `HERO_INTRO_DURATION_S` (number, seconds) and `HERO_INTRO_EASE` (GSAP ease string) exported from `lib/motion-constants.ts` — Task 4 (camera) and Task 5 (headline) both import these so the dolly-in and the headline reveal stay frame-synced without an event bus.
- Produces: an `<EffectComposer>` block inside `ScrollScene`'s `<Canvas>`, gated by the existing `isMobile` local state in `ParticleSystem`.

- [ ] **Step 1:** Run `npm install @react-three/postprocessing`.

- [ ] **Step 2:** Create `lib/motion-constants.ts`:
```typescript
// Shared timing so the Hero camera dolly-in (scroll-scene.tsx) and the
// headline reveal (hero.tsx) stay frame-synced without an event bus.
export const HERO_INTRO_DURATION_S = 2.2;
export const HERO_INTRO_EASE = "power3.out";
```

- [ ] **Step 3:** In `components/visuals/scroll-scene.tsx`, import `EffectComposer`, `Bloom`, `Vignette`, `ChromaticAberration` from `@react-three/postprocessing` and add them as children of `<Canvas>`, after `<ParticleSystem />`:
```tsx
<EffectComposer enableNormalPass={false}>
  <Bloom
    intensity={isMobile ? 0.4 : 0.85}
    luminanceThreshold={0.15}
    luminanceSmoothing={0.3}
    mipmapBlur
  />
  <Vignette eskil={false} offset={0.25} darkness={0.65} />
  {!isMobile && (
    <ChromaticAberration offset={[0.0006, 0.0006]} radialModulation={false} />
  )}
</EffectComposer>
```
`isMobile` already exists as local state in `ParticleSystem`; lift the `<EffectComposer>` into `ScrollScene`'s render (it needs to sit alongside `<ParticleSystem />` inside the same `<Canvas>`) — either read `isMobile` via a small prop passed down from `ParticleSystem` to a sibling, or (simpler) compute the same `window.matchMedia("(max-width: 768px)")` check once in `ScrollScene` itself via a lazy `useState` initializer identical to the one already in `ParticleSystem`, and pass it as a prop to both `ParticleSystem` and the new composer block. Do not duplicate the mobile-detection logic differently in two places — factor it so both reads agree.

- [ ] **Step 4:** Reduced motion: bloom and vignette are static (not time-animated) so they stay on even when `prefersReducedMotion` is true — only `ChromaticAberration` is skipped on mobile per Step 3 (that's a perf gate, not a motion gate). No additional reduced-motion branching is needed here since nothing in the composer animates per-frame.

- [ ] **Step 5:** Verify with `npm run dev`: confirm particles now have a visible glow halo (bloom), a subtle dark edge vignette, and (desktop only) a faint color-fringe at high-contrast edges. Confirm `npm run build` stays clean and desktop frame rate still feels smooth while scrolling (rough visual check, no formal profiling required).

- [ ] **Step 6: Commit**
```bash
git add lib/motion-constants.ts components/visuals/scroll-scene.tsx package.json package-lock.json
git commit -m "feat: add post-processing bloom/vignette and shared hero intro timing constants"
```

---

### Task 4: Hero entrance camera dolly-in (one-time intro)

**Mandatory tooling:** `threejs-camera`, `threejs-animation`, `gsap-core`, `gsap-react`, `gsap-timeline`, `motion-design` skills.

**Files:**
- Modify: `components/visuals/scroll-scene.tsx`

**Interfaces:**
- Consumes: `HERO_INTRO_DURATION_S`, `HERO_INTRO_EASE` from `lib/motion-constants.ts` (Task 3).
- Produces: no new external interface — purely an internal camera-offset behavior layered onto the existing `progress`/camera-lerp system in `ParticleSystem`.

- [ ] **Step 1:** In `ParticleSystem`, add a new ref alongside `progress`/`spin`/`pointer`: `const introOffset = useRef({ value: 1 });` (1 = fully "zoomed out" intro start, 0 = settled into the normal hero camera position).

- [ ] **Step 2:** In the `useGSAP` block's reduced-motion branch (the early-return path), set `introOffset.current.value = 0;` synchronously (alongside the existing `progress.current.value = 0;` reset) so reduced motion renders the fully-settled camera position immediately, no dolly.

- [ ] **Step 3:** In the non-reduced-motion branch of the same `useGSAP`, before (or alongside) the `SCENE_STATES.map` ScrollTrigger setup, add the one-time intro tween:
```typescript
gsap.to(introOffset.current, {
  value: 0,
  duration: HERO_INTRO_DURATION_S,
  ease: HERO_INTRO_EASE,
});
```
This runs once on mount, independent of scroll — it is not a `ScrollTrigger`, just a plain tween, so it always plays once per page load regardless of scroll position.

- [ ] **Step 4:** In `useFrame`, after computing `tz` (the scroll-driven camera z target) and before the `damp`-based position update, push the camera further out by the decaying intro offset:
```typescript
const introZ = introOffset.current.value * 2.4; // starts 2.4 units further back, decays to 0
state.camera.position.x += (tx - state.camera.position.x) * damp;
state.camera.position.y += (ty - state.camera.position.y) * damp;
state.camera.position.z += (tz + introZ - state.camera.position.z) * damp;
```
(Replaces the existing single-line `z` update — `tx`/`ty` lines stay as-is.)

- [ ] **Step 5:** Verify with `npm run dev`: hard-reload the page and confirm the camera visibly pulls in from further back over roughly 2 seconds before settling into the normal resting hero frame, with no jump/pop at the end (the `damp` easing should make the offset's decay feel continuous, not stepped). Then emulate `prefers-reduced-motion: reduce` in devtools, hard-reload again, and confirm the camera starts already at rest (no dolly).

- [ ] **Step 6: Commit**
```bash
git add components/visuals/scroll-scene.tsx
git commit -m "feat: add one-time hero camera dolly-in intro sequence"
```

---

### Task 5: Headline scan-line/wipe reveal

**Mandatory tooling:** `frontend-design`, `motion-design`, `tailwind-patterns` skills.

**Files:**
- Modify: `components/sections/hero.tsx`

**Interfaces:**
- Consumes: `HERO_INTRO_DURATION_S` from `lib/motion-constants.ts` (Task 3); finalized Hero copy from Task 1's content spec.

- [ ] **Step 1:** Import `HERO_INTRO_DURATION_S` from `@/lib/motion-constants` in `hero.tsx`. Update the eyebrow/`h1`/subhead text to the finalized strings from `docs/plans/2026-07-26-cinematic-v2-content-spec.md`.

- [ ] **Step 2:** Wrap the existing `motion.h1` in a new `motion.div` that clips it on reveal, reusing the existing `itemVariants` timing convention but with an explicit `clipPath` animation:
```tsx
<motion.div
  className="relative overflow-hidden"
  initial={prefersReducedMotion ? false : { clipPath: "inset(0 100% 0 0)" }}
  animate={{ clipPath: "inset(0 0% 0 0)" }}
  transition={{ duration: HERO_INTRO_DURATION_S * 0.7, ease: [0.16, 1, 0.3, 1] }}
>
  <motion.h1 variants={itemVariants} className="text-display-xl text-balance font-display font-semibold text-glow">
    {/* existing/updated headline copy */}
  </motion.h1>
  <motion.span
    aria-hidden="true"
    className="pointer-events-none absolute inset-y-0 w-24 bg-gradient-to-r from-transparent via-glow/70 to-transparent mix-blend-screen"
    initial={prefersReducedMotion ? false : { left: "-15%", opacity: 0 }}
    animate={{ left: "115%", opacity: [0, 1, 0] }}
    transition={{ duration: HERO_INTRO_DURATION_S * 0.7, ease: "easeInOut" }}
  />
</motion.div>
```
The `mix-blend-screen` scanline bar sweeps across the headline once as the clip-path reveals it — both share the same duration so they finish together. `text-glow`/`via-glow` reuse the existing `--color-glow` token (no new color).

- [ ] **Step 3:** Confirm the reduced-motion path: `initial={prefersReducedMotion ? false : {...}}` on both the wrapper and the scanline means reduced-motion users see the final state immediately (no clip animation, no sweeping bar), consistent with the rest of the file's existing `prefersReducedMotion ? false : "hidden"` pattern on `containerVariants`.

- [ ] **Step 4:** Verify with `npm run dev`: hard-reload, confirm the headline wipes in left-to-right with a brief light sweep, roughly finishing alongside the camera settling from Task 4 (they don't need to be frame-perfect, just visually part of the same "moment"). Emulate reduced motion and confirm the headline just appears, no wipe/sweep. Check mobile viewport width for wrap/clipping artifacts.

- [ ] **Step 5: Commit**
```bash
git add components/sections/hero.tsx
git commit -m "feat: add synced headline scan-line reveal and finalize hero copy"
```

---

### Task 6: Wire generated imagery into Hero and Services

**Mandatory tooling:** `frontend-design`, `tailwind-patterns`, `web-performance-optimization` skills.

**Files:**
- Modify: `components/visuals/scroll-scene.tsx`
- Modify: `components/sections/services.tsx`

**Interfaces:**
- Consumes: `public/images/hero-depth.png`, `public/images/services-panel.png`, and their `alt` text from Task 2's content-spec appendix.

- [ ] **Step 1:** In `components/visuals/scroll-scene.tsx`, inside the `ScrollScene` component's wrapping `<div className="fixed inset-0 -z-10 bg-ink">`, add a `next/image` layer *behind* the `<Canvas>` (as the first child, `<Canvas>` after it so the particles/bloom composite on top):
```tsx
import Image from "next/image";
import heroDepth from "@/public/images/hero-depth.png";
// ...
<div className="fixed inset-0 -z-10 bg-ink" aria-hidden>
  <Image
    src={heroDepth}
    alt="Textura abstrata de circuitos e linhas de sinal em verde sobre fundo escuro"
    fill
    priority={false}
    fetchPriority="low"
    className="object-cover opacity-30 mix-blend-screen"
  />
  <Canvas /* ...unchanged... */>
```
`opacity-30 mix-blend-screen` keeps it a subtle depth layer, not competing with the particles or the headline's contrast. `fetchPriority="low"` + `priority={false}` per the design spec's "never block LCP" constraint — the `h1` text remains the actual LCP element.

- [ ] **Step 2:** In `components/sections/services.tsx`, read the current card markup and add `services-panel.png` as a background image on the section (or on one card, whichever `frontend-design` judgment calls for given the existing layout — decorative, low-opacity, same "depth layer not focal point" treatment as Step 1). Use `next/image fill` with `alt="Painel holográfico abstrato representando automação de atendimento"` (no n8n mention), non-priority.

- [ ] **Step 3:** Verify with `npm run dev`: confirm both images render, don't overpower foreground text/card content (check contrast against existing copy), and don't shift layout (no CLS — `fill` + a positioned/sized parent should already prevent this, confirm visually). Run `npm run build` and confirm no image-optimization errors for the new static imports.

- [ ] **Step 4: Commit**
```bash
git add components/visuals/scroll-scene.tsx components/sections/services.tsx
git commit -m "feat: composite Higgsfield depth imagery into hero and services sections"
```

---

### Task 7: Parallel multi-agent audit

**Mandatory tooling:** `ui-ux-designer`, `accessibility-tester`, `web-design-reviewer`, `code-reviewer` — dispatched as parallel agents in a single message.

**Files:**
- Create: `docs/plans/2026-07-26-cinematic-v2-audit-findings.md`
- Modify: whichever files the triaged findings point to (likely `components/visuals/scroll-scene.tsx`, `components/sections/hero.tsx`, `components/sections/services.tsx`)

**Interfaces:**
- Consumes: the full diff produced by Tasks 1-6.
- Produces: a findings doc plus follow-up commits fixing anything Critical/High.

- [ ] **Step 1:** With `npm run dev` running, dispatch in **one message, four parallel `Agent` calls**:
  - `ui-ux-designer` — critique the new hero intro/bloom/scanline against the rest of the page for visual cohesion and "does this actually read as cinematic in 10s" (they get read-only tools; point them at `components/sections/hero.tsx`, `components/visuals/scroll-scene.tsx`, and ask them to describe what they'd see, not run a browser).
  - `accessibility-tester` — WCAG 2.2 pass on the new markup: contrast of headline against the new scanline/bloom background, `aria-hidden` correctness on decorative layers, reduced-motion completeness.
  - `web-design-reviewer` — live browser check (it drives its own browser session) of `localhost:3000` for layout breakage, responsiveness across breakpoints, and CLS from the new images.
  - `code-reviewer` — review the actual diff (`git diff` since the branch point) for the new Three.js/GSAP/postprocessing code: ref/effect correctness, no memory leaks (composer/geometry disposal), consistency with the file's existing patterns and comments.

- [ ] **Step 2:** Collect all four reports into `docs/plans/2026-07-26-cinematic-v2-audit-findings.md`, one section per agent, each finding labeled with severity (Critical/High/Medium/Low).

- [ ] **Step 3:** Fix every Critical/High finding. For Medium/Low findings, use judgment per `docs/CLAUDE.md`'s "when in doubt, do the recommended thing" convention — fix the cheap/obvious ones, note in the findings doc which ones are deliberately deferred and why.

- [ ] **Step 4:** Re-verify in browser after fixes (`npm run dev`), then `npm run lint && npm run build`.

- [ ] **Step 5: Commit**
```bash
git add docs/plans/2026-07-26-cinematic-v2-audit-findings.md
git add -u
git commit -m "fix: apply cinematic v2 audit findings (a11y, visual, code review)"
```

---

### Task 8: Final QA pass

**Mandatory tooling:** `webapp-testing` skill; `web-design-guidelines` skill.

**Files:** none (verification-only task; fixes here are follow-up micro-commits if anything surfaces)

- [ ] **Step 1:** Using the `webapp-testing` skill, load `localhost:3000` in a real browser session, hard-reload, and confirm: the hero camera dolly + headline scan-line reveal both play once on load and finish within ~2.5s; the particle field's bloom/vignette are visible; scrolling through every section (`Problema → Serviços → Como funciona → Resultados → FAQ → Contato`) still morphs the particle scene correctly (regression check on the existing 7-state system); the WhatsApp CTA link (`wa.me`) still opens correctly; no console errors.

- [ ] **Step 2:** Emulate `prefers-reduced-motion: reduce` in the browser session, hard-reload, and confirm: no camera dolly, no scan-line sweep, static composed hero frame, rest of the page's existing reduced-motion behavior unaffected.

- [ ] **Step 3:** Run `web-design-guidelines` against the finished Hero/Services sections for one last interface-guidelines pass (focus states, semantic structure, motion-reduction compliance) — fix anything it flags.

- [ ] **Step 4:** Run `npm run lint` and `npm run build` one final time, confirm both clean.

- [ ] **Step 5: Commit** (only if Steps 1-3 produced fixes; otherwise this task ends at Step 4 with nothing to commit)
```bash
git add -u
git commit -m "fix: final QA pass for cinematic v2 redesign"
```
