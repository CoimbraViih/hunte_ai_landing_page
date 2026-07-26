# PLAN — Hunter.AI Landing Page

Development milestones. Each milestone is a deliverable, testable increment. Do not start a milestone until the previous one is verified working. See [`../PRD.md`](../PRD.md) for full context and [`CLAUDE.md`](./CLAUDE.md) for working conventions.

**When in doubt, do the recommended thing.** Per [`CLAUDE.md`](./CLAUDE.md#working-conventions): ambiguous, low-stakes decisions within a milestone (copy wording, spacing, animation timing, etc.) should default to the relevant skill/agent's recommendation rather than pausing for a clarifying question. Reserve questions for decisions that are hard to reverse or change scope.

## Milestone 0 — Project setup ✅ Done

- Scaffold Next.js (App Router) + TypeScript + Tailwind CSS project
- Install and configure shadcn/ui
- Set up Space Grotesk, Manrope, JetBrains Mono fonts (next/font)
- Configure Tailwind theme tokens: ink `#0A0F0D`, signal green `#2EE6A0`, amber `#FFB23E`
- Import brand assets (logo, crosshair symbol) from `brand/` into `public/`
- Verify: app runs locally (`next dev`), base theme colors/fonts render on a blank page

**Delivered:** Next.js + TypeScript + Tailwind + shadcn/ui scaffolded, brand fonts/colors wired into `tailwind.config`/`app/globals.css`, logo/symbol imported into `public/`, Three.js/React Three Fiber + drei + framer-motion installed with a particle-field smoke-test component (`components/visuals/particle-field.tsx`). Verified with `npm run dev` + `npm run build`. Plan: [`docs/plans/2026-07-22-milestone-0-project-setup.md`](./plans/2026-07-22-milestone-0-project-setup.md).

## Milestone 1 — Page shell & navigation ✅ Done

- Build base layout: header with logo, single WhatsApp CTA button, footer
- Implement `wa.me` link (confirm target phone number with user before hardcoding)
- Responsive shell: mobile-first, works down to small phone widths
- Verify: header/footer render correctly across breakpoints, WhatsApp link opens correctly

**Delivered:** `lib/whatsapp.ts` (centralized `buildWhatsAppLink()` helper, placeholder number), `components/layout/whatsapp-cta.tsx` (reusable CTA with signal-green glow + hover/tap micro-interaction, server-renderable), `components/layout/site-header.tsx` (sticky header, client component — transparent-to-blurred transition on scroll, signal-tinted border, one-time entrance animation via framer-motion), `components/layout/site-footer.tsx` (minimal footer, symbol + copyright), all wired into `app/layout.tsx`. Built via subagent-driven development (implementer + reviewer per task, plus a final whole-branch review); merged to `master` and pushed to GitHub. No nav anchor links yet (no sections to link to). **Known follow-up:** placeholder WhatsApp number (`5511999999999`, flagged with `TODO` in `lib/whatsapp.ts`) needs the real number before launch; `pt-20` hero clearance is hand-tuned to the header's current height. Design: [`docs/plans/2026-07-22-milestone-1-page-shell-navigation-design.md`](./plans/2026-07-22-milestone-1-page-shell-navigation-design.md). Plan: [`docs/plans/2026-07-22-milestone-1-page-shell-navigation.md`](./plans/2026-07-22-milestone-1-page-shell-navigation.md).

## Milestone 2 — Hero section ✅ Done

- Hero headline + subheadline addressing the core pain (slow/disorganized customer service losing sales)
- Primary WhatsApp CTA above the fold
- Crosshair/brand visual treatment per brand book
- Verify: hero is the clear first impression, CTA is prominent and functional on mobile + desktop

**Delivered:** `components/sections/hero.tsx` — headline/subheadline naming the pain and the `agentes de IA humanizados` solution, a prominent `WhatsAppCta`, and the crosshair/mira symbol as a centered, non-distorted decorative background (`alt=""`/`aria-hidden`), with a staggered framer-motion entrance and a subtle desktop-only mouse parallax, both correctly disabled under `prefers-reduced-motion`. Depth cues added to `components/visuals/particle-field.tsx` (vertex-color brightness variation by depth) to reinforce the 3D field without introducing new colors or glass panels. Built via subagent-driven development (implementer + reviewer per task); two real defects — a reduced-motion race condition and a crosshair aspect-ratio distortion — were caught during browser-based verification and fixed before task approval. A dedicated accessibility pass confirmed contrast, the decorative-image treatment, and keyboard focus all PASS via real browser testing. A final independent bug hunt (post-review) also caught and fixed a reduced-motion hydration mismatch and a stale parallax offset before merge. Merged to `master` and pushed to GitHub via [PR #1](https://github.com/CoimbraViih/hunte_ai_landing_page/pull/1); feature branch deleted. Design: [`docs/plans/2026-07-22-milestone-2-hero-section-design.md`](./plans/2026-07-22-milestone-2-hero-section-design.md). Plan: [`docs/plans/2026-07-22-milestone-2-hero-section.md`](./plans/2026-07-22-milestone-2-hero-section.md).

## Milestone 3 — Services section (3 offers) ✅ Done

- Section presenting the 3 services as distinct cards/blocks:
  1. Agentes de IA humanizados para atendimento
  2. Criação de site
  3. Redesign/otimização de site
- Copy must describe outcomes, not the automation tooling (no mention of n8n)
- Verify: each service is scannable, hierarchy is clear, no implementation-detail leaks in copy
- Tooling: use the shadcn MCP for the card primitive, the `frontend-design` skill for layout/visual quality, and `motion-design`/`gsap-scrolltrigger` if cards get scroll-triggered entrances.

**Delivered:** `components/sections/services.tsx` — a 3-card grid (shadcn `Card` primitive, `lucide-react` icons: `MessageCircle`/`Globe`/`RefreshCw`) below the hero, wired into `app/page.tsx`. Copy and a schema.org `Service`/`Organization` JSON-LD block were finalized in a dedicated content pass (`docs/plans/2026-07-23-milestone-3-content-spec.md`) using the `copywriting`, `copy-editing`, `schema`, and `ai-seo` skills before implementation. Built via subagent-driven development (implementer + reviewer per task) with two extra mandatory quality gates beyond the usual hero-style pass: an independent design review (`ui-designer` agent, fixed a generic corner-badge icon layout and cramped card padding) and an SEO audit (`seo-specialist` agent + `seo-audit` skill — verdict: pass). Accessibility QA caught and fixed a real defect: shadcn's `CardTitle` renders a non-semantic `<div>`, silently dropping all 3 service titles from the heading outline — replaced with native `<h3>`. Entrance animation reuses the hero's exact `whileInView` stagger timing/easing and `prefers-reduced-motion` detection pattern for a consistent motion system. **Known follow-up (deferred, not a defect):** the embedded JSON-LD's `Organization` node uses a placeholder domain (`https://hunterai.com.br`) and lacks `logo`/`sameAs`/`contactPoint` — both require real brand assets/domain not yet finalized; revisit when Milestone 6 configures `app/layout.tsx` metadata. Design: [`docs/plans/2026-07-23-milestone-3-services-section-design.md`](./plans/2026-07-23-milestone-3-services-section-design.md). Content spec: [`docs/plans/2026-07-23-milestone-3-content-spec.md`](./plans/2026-07-23-milestone-3-content-spec.md). Plan: [`docs/plans/2026-07-23-milestone-3-services-section.md`](./plans/2026-07-23-milestone-3-services-section.md).

## Milestone 4 — Trust/credibility section ✅ Done

- Section reinforcing why a non-technical owner should trust Hunter.AI (e.g., how it works in plain terms, what to expect after reaching out)
- Keep light — this is not a full case-studies/testimonials system, just enough to reduce friction before the CTA
- Verify: section supports conversion intent without overloading the page
- Tooling: `frontend-design` skill for layout; keep animation consistent with earlier sections via `motion-design` principles.

**Delivered:** `components/sections/trust.tsx` — a "Como funciona" 3-step list (Rastrear/Mirar/Capturar, adapted from `brand/hunter-ai-landing.html`'s own hunting-motif copy) below Services, wired into `app/page.tsx`. Deliberately a vertical numbered `<ol>` with dashed row dividers and signal-colored circular badges, not a card grid, to read as a distinct-but-consistent third section rather than a Services reskin. Copy finalized in a dedicated content pass (`docs/plans/2026-07-24-milestone-4-content-spec.md`) using the `copywriting` and `copy-editing` skills. Built via subagent-driven development in an isolated worktree (implementer + reviewer per task, plus a final whole-branch review): Task 2's implementation used `frontend-design`, `motion-design`, `tailwind-patterns`, `ui-design-system`, and `ui-ux-pro-max`; Task 3's accessibility pass (via the `accessibility-tester` agent and the `web-design-guidelines` skill) caught and fixed a real defect — the steps were plain `div`s instead of a semantic `<ol>/<li>`, so screen readers had no sense of step order — fixed with native list semantics plus `aria-hidden` on the now-redundant visible `01/02/03` numerals; Task 4's design-quality pass (`ui-designer` agent, the `web-design-reviewer` command, and the `screenshot-ui-analyzer` agent) investigated every finding against live DOM measurements and found no real defect, only spec-matched decisions (e.g. the Services→Trust whitespace follows both sections' already-approved `py-24 sm:py-32` padding) and screenshot capture-timing artifacts. Entrance animation reuses Hero/Services' exact `whileInView` stagger timing/easing and `prefers-reduced-motion` detection pattern. Reviewed but deliberately not used: `gsap-*`/`threejs-*` skills (no WebGL/choreography need beyond what framer-motion already does), `text-to-lottie` (no Lottie asset needed), SEO agents/skills (no new structured-data surface), `ui-ux-designer` (redundant with `ui-designer`+`web-design-reviewer` on the same section). Merged to `master`; feature branch (`worktree-milestone-4-trust-credibility-section`) deleted locally and on GitHub. Design: [`docs/plans/2026-07-24-milestone-4-trust-credibility-design.md`](./plans/2026-07-24-milestone-4-trust-credibility-design.md). Content spec: [`docs/plans/2026-07-24-milestone-4-content-spec.md`](./plans/2026-07-24-milestone-4-content-spec.md). Plan: [`docs/plans/2026-07-24-milestone-4-trust-credibility.md`](./plans/2026-07-24-milestone-4-trust-credibility.md).

## Cross-milestone review & bugfix pass (2026-07-24) ✅ Done

A full review of everything delivered in Milestones 0-4, run before starting Milestone 5, using the project's error-correction tooling: the `code-reviewer`, `security-auditor`, `unused-code-cleaner`, and `accessibility-tester` agents in parallel across the whole app (`app/`, `components/`, `lib/`), followed by root-cause-first fixes per the `systematic-debugging` skill.

**Found and fixed:**
- `app/layout.tsx` never actually applied the dark theme — `<html>`/`<body>` had no `.dark` class, so the page's real background was shadcn's light-mode white token, only hidden by coincidental section backgrounds (would show through on overscroll/tall viewports). Set `bg-ink text-zinc-50` directly on `<body>`.
- `<html lang="en">` on an all-Portuguese page (confirmed independently by both the code review and the accessibility audit) — corrected to `lang="pt-BR"`.
- Two real ESLint failures (`react-hooks/set-state-in-effect` in `hero.tsx`'s parallax effect, `react-hooks/purity` in `particle-field.tsx`'s `Math.random()`-inside-`useMemo`) — both fixed at the root (render-time derivation for the former, a `useState` lazy initializer for the latter), not suppressed.
- A WCAG AA contrast failure: `text-zinc-500` (4.00:1 against `bg-ink`) used inconsistently in two spots (services card index, footer copyright) while every other muted-text instance on the page already used the passing `text-zinc-400` (7.54:1) — brought in line.
- Missing `scroll-margin-top` on the `#servicos`/`#como-funciona` anchor targets — preventive fix so a future nav link won't land content under the fixed header.
- Added a skip-to-content link + `id="main-content"` (page-composition-level a11y gap no single-section review would catch).
- Dead code: `components/ui/button.tsx` (zero consumers — CTAs use the hand-rolled `WhatsAppCta`) and unused `CardTitle`/`CardAction`/`CardFooter` exports from `components/ui/card.tsx` removed entirely.
- `eslint.config.mjs` was linting an unrelated foreign project directory that happened to be sitting under `.claude/worktrees/` (not a git worktree of this repo) — scoped `.claude/**` out of lint.
- `npm dedupe` hoisted a duplicate dev-only `zod` resolution; a separate `three@0.170.0`/`0.185.1` duplication (via `@react-three/drei`'s `stats-gl` transitive dependency) remains and isn't fixable via dedupe alone — `stats-gl` itself pins an incompatible range.

**Investigated, no fix needed:** the `AGENTS.md`/`CLAUDE.md` claim that this is a modified Next.js with docs at `node_modules/next/dist/docs/` was independently flagged as a possible prompt-injection by the code-review pass — verified directly (`ls node_modules/next/dist/docs`) and confirmed the directory genuinely exists in this project's installed `next@16.2.11`, so no action taken. `dangerouslySetInnerHTML` (services JSON-LD) confirmed safe (static data only, no user input). `npm audit`'s 6 advisories (postcss/sharp bundled inside `next`, `@hono/node-server` via the `shadcn` dev CLI) all require a breaking downgrade to "fix" (`next` 16→9) that would be far worse than the advisories themselves — left as a known, accepted pre-launch item, not force-fixed.

**Deferred (noted, not blockers):** security headers (CSP/`X-Frame-Options`/etc.) in `next.config.ts` — appropriate for Milestone 6/7, not a defect in existing code; `@react-three/drei` unused-in-code-today status — kept, since Milestone 0 explicitly provisioned it for future 3D work.

Verified via `npm run lint` (0 problems) and `npm run build` (clean) after every fix. Built in an isolated worktree, merged to `master`, feature branch deleted locally and on GitHub.

## Milestone 5 — Final CTA & footer ✅ Done

- Closing CTA section repeating the WhatsApp contact path
- Footer with brand mark, minimal links (no dead links/pages)
- Verify: full page scroll flows logically from hero → services → trust → final CTA
- Tooling: reuse existing `WhatsAppCta`/`site-footer` patterns; `frontend-design` skill for the closing CTA treatment.

**Delivered:** `components/sections/final-cta.tsx` — a centered, card-style closing CTA (`id="contato"`, signal-tinted radial glow, header → lede → `WhatsAppCta` → micro-copy) rendered after `<Trust />`, reusing the existing `WhatsAppCta`/`lib/whatsapp.ts` with no new contact channel. `components/layout/site-footer.tsx` gained a `<nav aria-label="Rodapé">` with 2 real anchor links (`Serviços` → `#servicos`, `Como funciona` → `#como-funciona`) — resolving the in-page-nav-links deferral noted since Milestone 1, now that the page has a full set of anchored sections; `SiteHeader` itself stayed out of scope by explicit design decision. Copy finalized in a dedicated content pass (`docs/plans/2026-07-24-milestone-5-content-spec.md`). Built via subagent-driven development in an isolated worktree, following the project's established 4-task pattern (content → build → accessibility QA → design review) plus a 5th whole-milestone review task added at this milestone: `code-reviewer`, `security-auditor`, `unused-code-cleaner`, and `seo-specialist` agents ran in parallel against the full milestone diff, plus a second whole-page-context `accessibility-tester` pass. Two real defects were caught and fixed this way: `components/sections/services.tsx` (a Milestone 3 file) still had the exact `prefers-reduced-motion` bug that an earlier task in this same milestone had root-caused and fixed in `hero.tsx`/`trust.tsx` — a per-section review would have missed this, since it only surfaced once the whole milestone's changes (the new shared `hooks/use-prefers-reduced-motion.ts` hook) were visible together; and the shared `WhatsAppCta` component had no `focus-visible` treatment, inconsistent with the new footer nav links this milestone added. Both fixed, plus footer nav link deduplication (mapped array instead of copy-pasted JSX), enlarged footer nav tap targets (WCAG 2.5.8), and the footer `aria-label`. A final whole-branch review (dispatched on the most capable available model) found 0 Critical/Important issues and verdict "ready to merge." Merged to `master` and pushed to GitHub via [PR #3](https://github.com/CoimbraViih/hunte_ai_landing_page/pull/3); feature branch deleted locally and on GitHub. **Known limitation:** no Playwright/Chrome DevTools MCP browser automation was available in the execution environment for this milestone; verification relied on `npm run lint`/`npm run build` (both clean), a curl-based SSR sanity check confirming the WhatsApp CTA renders 3× and both footer anchors resolve to real section IDs, and static code review — a live in-browser pass (scroll behavior, `prefers-reduced-motion` toggle, responsive breakpoints) is recommended as a follow-up before/during Milestone 6's cross-browser QA pass. Design: [`docs/plans/2026-07-24-milestone-5-final-cta-footer-design.md`](./plans/2026-07-24-milestone-5-final-cta-footer-design.md). Plan: [`docs/plans/2026-07-24-milestone-5-final-cta-footer.md`](./plans/2026-07-24-milestone-5-final-cta-footer.md).

## Total Redesign — 3D cinematic scroll experience + SEO + FAQ ✅ Done

A full page-composition redesign requested directly by the user (not an incremental milestone): replaced Hero → Serviços → Trust → CTA final → Footer with Hero → Problema → Serviços → Como funciona → Resultados → FAQ → CTA final → Footer, driven by a persistent GSAP ScrollTrigger + Three.js particle scene that morphs across 7 states as the page scrolls, plus a full SEO technical pass and a new FAQ section with `FAQPage` schema. Supersedes the prior page composition described in Milestones 1-5 above (those milestones' components were restyled/reordered, not replaced from scratch).

**Delivered:** `components/visuals/scroll-scene.tsx`/`scroll-scene-loader.tsx` (7-state GSAP-driven particle scene, superseding `particle-field.tsx`), rebuilt `hero.tsx`, two new sections (`problema.tsx`, `prova.tsx`) plus a new `faq.tsx` (shadcn/Base UI accordion, 8 Q&A pairs, `FAQPage` JSON-LD single-sourced from the same data driving the visible accordion), restyled `services.tsx`/`trust.tsx`/`final-cta.tsx` on an extended token palette (`bg-ink-deep`, `text-glow`/`border-glow`, larger display type scale), a full SEO pass (`app/layout.tsx` Metadata API, `app/sitemap.ts`, `app/robots.ts`, `app/opengraph-image.tsx`), and a footer nav entry for FAQ discoverability. Built via subagent-driven development across 14 tasks (content/SEO spec → design tokens → 3D engine → 7 section builds → SEO pass → accessibility/performance QA → design-quality review → whole-branch review), each with its own implementer + task reviewer (several with fix rounds — e.g. a Task 6 WCAG contrast regression, a Task 4 CTA-parallax UX issue), plus a final whole-branch pass dispatching `code-reviewer`, `security-auditor`, `unused-code-cleaner`, `seo-specialist`, and `accessibility-tester` in parallel.

**Real defects caught and fixed across the review passes (not just cosmetic):** the persistent 3D scene was fully invisible past Hero/Problema (opaque section backgrounds occluded the canvas) — fixed with translucent, contrast-checked backgrounds; FAQ answers were absent from the DOM when collapsed (Base UI's `keepMounted: false` default), contradicting the page's own `FAQPage` JSON-LD — fixed with `hiddenUntilFound`; an invalid duplicate `<h3>` per FAQ question (22 total h3s instead of 14) — fixed; a real `npm run lint` failure (`react-hooks/immutability` on a mutable particle buffer stored in `useState`) — fixed by moving the buffer to a lazy `useRef`; a missing Open Graph/Twitter share image (weakens WhatsApp link previews, the site's own primary channel) — fixed with `app/opengraph-image.tsx`; a reduced-motion mid-scroll toggle left the 3D scene's camera stuck off-target after its particles reset — fixed; an unused `@react-three/drei` dependency removed.

**Known, documented trade-off (non-blocking):** the `prefers-reduced-motion` remount-key mechanism (`hooks/use-prefers-reduced-motion.ts`) now latches to a single one-time remount (fixing a page-load race) rather than remounting on every later OS-level toggle (which used to cause a visible flicker on already-visible sections); the accepted residual gap is that enabling reduced motion *mid-session*, for a section not yet scrolled into view, can still play that section's entrance animation once. A follow-up (`<MotionConfig reducedMotion="user">`) would close this fully if it matters in practice.

**Verified:** `npm run build`/`npm run lint` clean on the merged result (`node_modules` re-synced via `npm install` after merge to pick up the new `gsap`/`@gsap/react` dependencies); live axe-core + Lighthouse accessibility pass — 0 violations, WCAG 2.2 AA, including a live (particles-animating) pixel-contrast re-verification of the translucent section backgrounds; independent security audit — LOW RISK, no forms/backend/secrets introduced; independent SEO audit — clean; independent copy-editing pass against the approved content spec — zero drift, zero forbidden-term ("n8n") mentions, one pre-existing minor grammar nit fixed (FAQ Q4). Merged to `master` via [PR #4](https://github.com/CoimbraViih/hunte_ai_landing_page/pull/4); feature branch deleted locally and on GitHub. Design spec: [`docs/plans/2026-07-24-total-redesign-design.md`](./plans/2026-07-24-total-redesign-design.md). Content spec: [`docs/plans/2026-07-24-total-redesign-content-spec.md`](./plans/2026-07-24-total-redesign-content-spec.md). Plan: [`docs/plans/2026-07-24-total-redesign.md`](./plans/2026-07-24-total-redesign.md).

## Milestone 6 — Polish & QA

Largely covered by the Total Redesign initiative above (Task 12's accessibility/performance QA pass, Task 13's design-quality review, Task 14's whole-branch review) — remaining gap is a literal **Chrome DevTools MCP** cross-browser/responsive pass across real breakpoints (mobile/tablet/desktop), not yet driven with that specific tooling.

- Cross-browser/responsive pass (mobile, tablet, desktop)
- Accessibility check: contrast (dark background + accent colors), focus states, semantic HTML
- Performance pass: image optimization, font loading strategy, Lighthouse check
- Verify: production build (`next build`) is clean, Lighthouse scores are healthy
- Tooling: drive the pass with the **Chrome DevTools MCP** (console/network/perf traces, screenshots across breakpoints) and audit against the **web-design-guidelines** skill before sign-off.

## Milestone 7 — Deploy (teste em andamento) 🔄 Em andamento

- Deploy to Vercel
- Confirm domain, verify WhatsApp CTA in production
- Verify: live URL matches local build, CTA tested end-to-end on real devices

**Status parcial:** Milestone 6 (Polish & QA) ainda não foi feito — a pedido do usuário, pulamos direto para um **deploy de teste** (preview, não produção) para validar hospedagem/build reais no Vercel antes da passada final de QA. `npm run build` e `npm run lint` rodaram limpos localmente antes do deploy. Disparado via `mcp__claude_ai_Vercel__deploy_to_vercel` (target `preview`, projeto `hunterai-landing-page`, time `viihcoimbra7x-9058s-projects`) com os 24 arquivos-fonte do app (excluindo `brand/`, que não é referenciado em código). Deployment id `dpl_7dybiJYok6kwFiToNuAz8YPtG5gH`, URL de preview `https://hunterai-landing-page-31cdyfavx-viihcoimbra7x-9058s-projects.vercel.app`, Inspector `https://vercel.com/viihcoimbra7x-9058s-projects/hunterai-landing-page/7dybiJYok6kwFiToNuAz8YPtG5gH`.

**Bloqueio de verificação:** as tools de leitura do conector Vercel (`get_deployment`, `list_deployments`, `get_deployment_build_logs`, `list_projects`) retornam 404/403 para este deployment/projeto — aparentam operar em um escopo diferente do que recebeu o deploy, então não foi possível confirmar programaticamente o status do build. A URL de preview também está atrás do Vercel Authentication (SSO), então `WebFetch` não consegue acessá-la sem sessão logada. **Próximo passo:** o usuário confirmar visualmente (logado na própria conta Vercel) se o build passou e a página renderiza corretamente, usando o link do Inspector acima ou o dashboard do Vercel.

**Itens conhecidos, não incluídos neste deploy de teste:** `package-lock.json` (Vercel roda `npm install` sem lockfile) e `app/favicon.ico` (binário grande demais para o payload desta chamada — resulta em 404 na rota de favicon, não quebra o build). Nenhum dos dois afeta a renderização das seções.

---

## Future / out of scope for now

- Contact form with Resend email delivery (only if scope expands beyond WhatsApp-only CTA)
- Any Supabase-backed data capture or platform features
- Do not start these until explicitly requested — see [`CLAUDE.md`](./CLAUDE.md) constraints.
