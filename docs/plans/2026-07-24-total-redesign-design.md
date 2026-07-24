# Total Redesign — Design Spec

Date: 2026-07-24
Status: Approved by user, proceeding to implementation without further design review gates (user will review the finished result and request changes if needed).

## Context

Milestones 0-5 delivered a working, tested single-page site (Hero → Serviços → Como funciona → CTA final → Footer) with an approved dark ink/signal-green/amber design language. Before Milestone 6 (Polish & QA), the user requested a total visual/structural redesign: a spectacular, attention-grabbing, cinematic/futuristic page with full 3D scroll storytelling, a magnificent SEO pass, and a new FAQ section — while preserving every non-negotiable constraint from `docs/CLAUDE.md` (no forms/backend, WhatsApp-only CTA, never mention n8n publicly).

This spec supersedes the current page composition. Milestone 6 in `docs/PLAN.md` will be re-scoped/renumbered to reflect this redesign once implementation is scheduled (see "Plan handoff" below).

## Non-negotiable constraints (carried over, confirmed unchanged)

- No forms, login, or backend calls. Single CTA = `wa.me` link via existing `lib/whatsapp.ts`/`components/layout/whatsapp-cta.tsx`.
- Never mention n8n publicly. Copy always says "agentes de IA humanizados."
- Brand core stays recognizable: signal green `#2EE6A0` and the crosshair/mira motif remain the visual anchor even as the palette/type scale evolve.

## 1. Information architecture

New section order (full redesign, approved):

1. **Hero** — full-screen 3D cinematic open, refined headline/subhead, WhatsApp CTA above the fold.
2. **Problema** (new, short) — 1-2 lines naming the pain (slow/disorganized attendance losing sales); 3D scene begins reacting to scroll.
3. **Serviços** (existing 3 services, restyled) — 3D scene forms 3 distinct clusters, one per service.
4. **Como funciona** (existing Trust/process content, restyled) — 3D clusters connect into a single pipeline.
5. **Prova/Resultados** (new, lightweight, honest — no fabricated case studies/testimonials) — reframes trust signals (what to expect, response-time promise, human+AI framing).
6. **FAQ** (new) — objection-handling accordion, `FAQPage` schema.
7. **CTA final** (existing, restyled).
8. **Footer** (existing, minor visual refresh).

## 2. Visual identity evolution

Brand core kept, execution elevated:

- Ink base `#0A0F0D` gains a secondary deep gradient layer (`#0A0F0D` → `#060907`) for spatial depth between sections.
- New tertiary tone: desaturated cyan-white specular/glass highlight color for 3D geometry accents (exact hex finalized via `design-dna`/`frontend-design` during build, not frozen here).
- Amber `#FFB23E` keeps its existing "human warmth" role; signal green `#2EE6A0` stays the primary accent.
- Typography stays Space Grotesk / Manrope / JetBrains Mono, pushed to a much larger display scale with tighter tracking for hero-level impact; stronger contrast between display and body sizes than the current page.
- Motion language: deliberate/weighty easing (anticipation before reveals, controlled overshoot on CTA hover) per `motion-design` principles — futuristic, not playful/bouncy.

## 3. 3D cinematic scroll narrative

Single persistent `<Canvas>` (extends `components/visuals/particle-field.tsx`), single continuous GSAP ScrollTrigger-driven timeline (`useGSAP`) — no remounting per section:

| Section | Scene state |
|---|---|
| Hero | Dense particle field coalesces into a large crosshair silhouette; slow camera drift; desktop mouse parallax |
| Problema | Crosshair fractures/scatters — visual tension |
| Serviços | Particles regroup into 3 orbiting clusters, one per service card; camera pushes in per card |
| Como funciona | Clusters connect via animated light-trails into one pipeline |
| Prova/Resultados | Pipeline settles into a steady glowing orbit (stability cue) |
| FAQ | 3D recedes to low-opacity background presence — focus shifts to the accordion |
| CTA final | Camera pulls back to reveal the full, now-resolved crosshair — visual payoff |

Technical notes:

- `prefers-reduced-motion`: static, well-composed fallback frame per section, same pattern already established in `hero.tsx`/`trust.tsx`.
- Mobile: capped particle count / simplified material path; `<Canvas>` dynamically imported with `ssr: false` and a static gradient/crosshair-image loading fallback so there's no hydration flash or SSR WebGL cost.
- Skills used during build: `threejs-scenes`, `threejs-geometries`, `threejs-materials`, `threejs-lights`, `threejs-camera`, `threejs-animation`, `threejs-postprocessing`, `threejs-renderers`, `threejs-helpers`, `gsap-core`, `gsap-scrolltrigger`, `gsap-timeline`, `gsap-react`, `gsap-performance`, `gsap-utils`, `motion-design`.

## 4. FAQ content strategy

Topics to cover (final copy written during the content pass using `copywriting`, `copy-editing`, `customer-research`, `marketing-psychology`, `marketing-strategy-pmm`):

1. Diferença entre um "agente de IA humanizado" e um chatbot robótico comum.
2. Preciso saber tecnologia/programação para usar? (no — zero technical burden)
3. Quanto tempo leva para colocar no ar?
4. O cliente percebe que está falando com uma IA? (framing: natural, human-toned, transparent when needed)
5. Funciona só no WhatsApp ou também Instagram/site?
6. Como funciona o investimento? (no fixed price published — routes to WhatsApp for a quote, consistent with the rest of the page never publishing pricing)
7. Preciso trocar de número de WhatsApp?
8. Já tenho um site — dá para só melhorar em vez de refazer do zero? (ties to the redesign/otimização service)

Each answer written to reduce a specific purchase objection (marketing-psychology framing: loss aversion on "losing sales" pain, social proof honestly framed, effort/risk reduction), not just to describe the feature.

## 5. SEO plan ("magnificent" pass)

- **Metadata**: full Next.js Metadata API in `app/layout.tsx` — title template, meta description, Open Graph + Twitter card images, canonical URL.
- **Structured data**: update existing `Organization`/`Service` JSON-LD, add new `FAQPage` JSON-LD (via `schema` skill) matching the FAQ section exactly (schema markup must mirror visible page content).
- **Technical SEO**: `sitemap.xml` and `robots.txt` via Next.js file conventions; semantic heading hierarchy audit (single `h1` in Hero, ordered `h2`/`h3` per section); `next/image` for any new raster assets; font loading stays on `next/font` (already correct).
- **AI/answer-engine optimization** (`ai-seo` skill): structure FAQ and key claims as direct-answer blocks so AI assistants/AI Overviews can cite the page accurately.
- **Domain**: still not finalized — continue the Milestone 3 precedent of a clearly marked placeholder (`hunterai.com.br`) in one place, easy to swap.
- **Audit pass**: `seo-specialist` agent + `seo-audit`/`seo-fundamentals`/`seo-optimizer`/`site-architecture` skills run against the finished page before sign-off, same pattern as Milestone 3/5's whole-milestone review.

## 6. Performance & accessibility safeguards

- `prefers-reduced-motion` fallback required for every new animated element (established project pattern, not optional).
- Mobile perf budget enforced on the 3D scene (particle count cap, dynamic import, no SSR WebGL).
- Contrast re-verified for every new color (deep ink gradient, cyan-white glow) against WCAG AA, since the palette is expanding.
- `accessibility-tester` agent + `web-design-guidelines` skill pass before merge, matching the existing milestone QA convention.
- This redesign effectively absorbs Milestone 6's cross-browser/responsive/Lighthouse pass — that milestone's checklist (`docs/PLAN.md`) will be run against the redesigned page rather than the old one.

## 7. Tooling — mandatory skill/agent usage

Per explicit user instruction, all relevant design, 3D/motion, SEO, and marketing-psychology tooling must be used, not just referenced:

- **Design/frontend**: `frontend-design`, `design-dna`, `ui-design-system`, `ui-ux-pro-max`, `tailwind-patterns`, `ui-designer` agent, `ui-ux-designer` agent, `screenshot-ui-analyzer` agent, `web-design-guidelines` skill, `web-design-reviewer` command.
- **3D/motion**: all `threejs-*` skills relevant to the scene, all `gsap-*` skills, `motion-design`.
- **Content/psychology**: `copywriting`, `copy-editing`, `customer-research`, `marketing-psychology`, `marketing-strategy-pmm`.
- **SEO**: `seo-audit`, `seo-fundamentals`, `seo-optimizer`, `ai-seo`, `schema`, `site-architecture`, `seo-analyzer` agent, `seo-specialist` agent.
- **QA/process**: `accessibility-tester`, `code-reviewer`, `security-auditor`, `unused-code-cleaner` agents; `systematic-debugging`; `subagent-driven-development`; `using-git-worktrees`; `verification-before-completion`; `finishing-a-development-branch`.

## Plan handoff

Next step: `writing-plans` skill produces the implementation plan (task breakdown, likely: content/SEO spec pass → 3D scene foundation → section-by-section rebuild → FAQ → whole-redesign QA pass), executed via an isolated worktree following the project's established subagent-driven-development pattern. `docs/PLAN.md` will be updated once the plan is in place to reflect this redesign initiative ahead of Milestone 6.
