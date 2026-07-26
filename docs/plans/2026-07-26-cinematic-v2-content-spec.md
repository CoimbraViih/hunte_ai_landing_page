# Cinematic v2 — Hero Copy Pass (Content Spec)

Finalized, verbatim copy for Task 1 of `docs/plans/2026-07-26-cinematic-v2.md` / `docs/plans/2026-07-26-cinematic-v2-design.md`. This is the single source of truth Task 5 (Hero headline reveal choreography) and Task 6 paste from **verbatim** — no paraphrasing downstream.

Produced with a real pass through all three mandatory skills — `copywriting`, `marketing-psychology`, `copy-editing` — each invoked live via the `Skill` tool. See "Skill passes" below for what each contributed.

No code changes were made in this task — spec only, per task brief.

---

## 1. Hero (`components/sections/hero.tsx`)

| Field | Copy |
|---|---|
| Eyebrow/badge | `Sempre alerta. Sempre no alvo.` |
| `h1` | `Agora, cada silêncio custa uma venda.` |
| Subhead | `Agentes de IA humanizados da Hunter.AI respondem, qualificam e agendam no WhatsApp, Instagram e site — 24 horas por dia, sem perder o tom humano.` |
| CTA | *(unchanged — existing `WhatsAppCta` component, label `Falar no WhatsApp agora`)* |

**Rationale — eyebrow (unchanged):** `Sempre alerta. Sempre no alvo.` already delivers the crosshair/mira motif the cinematic pass is meant to lean into — a scan through `copywriting`'s clarity checklist and `copy-editing`'s voice sweep found no shift needed. Rewriting it risked diluting the one line on the page that's *already* built around the brand symbol; better to build the new `h1` to work with it than to compete with it.

**Rationale — `h1` (new):** Three headline candidates were drafted and run through a full `copy-editing` pass (grammar/accentuation, punctuation, filler, mobile/desktop wrap):

- Candidate A (shipped baseline): `Cada minuto de silêncio é uma venda indo embora.` — grammatically clean, but reads as a general/habitual truth (gerund construction "indo embora" softens the tense) rather than a high-stakes *present-moment* statement; also close in register to the Problema `h2` that follows it.
- Candidate B (chosen): `Agora, cada silêncio custa uma venda.` — leads with `Agora,` (a clean, dramatic first beat for a staged word-by-word/clause-by-clause reveal), swaps the gerund for an active verb (`custa`), and is 30% shorter than the baseline (6 words vs. 8), giving a tighter two-clause break (`Agora, cada silêncio` / `custa uma venda.`) that balances cleanly at both a narrow mobile viewport and a large desktop display-type size with no orphaned words.
- Candidate C (rejected): `Cada venda sem resposta é um alvo que escapa.` — attempted to fold the crosshair motif directly into the `h1`, but this inverts what "alvo" means everywhere else on the page (the eyebrow's "sempre no alvo" frames the target as the thing the agent *hits*, not the thing that *escapes*) — a mixed-metaphor `copy-editing` flagged as a clarity risk for a non-technical SMB-owner reader who has one pass to get the message, per the "avoid abstract/poetic" brief constraint.

Per `marketing-psychology`: Candidate B leans on **loss aversion** (silence has an immediate cost, not a hypothetical one) and **present bias**/hyperbolic discounting framing (`Agora` puts the stakes in the reader's current moment, not a vague future) — both stronger fits for a cinematic, high-stakes-now tone than the baseline's more reflective phrasing. No new facts, numbers, or response-time claims were introduced — `custa` states a consequence of silence, not a measured statistic, and doesn't contradict or duplicate the concrete "resposta imediata" claim already owned by the Prova section.

**Rationale — subhead:** near-identical to the shipped subhead, one verb swapped: `atendem` → `respondem`. This creates a direct echo of the new `h1`'s `silêncio` framing (`silêncio` → `respondem`, silence answered), tightening the Hero's internal narrative arc without changing any fact — channels (WhatsApp, Instagram, site), cadence (24 horas por dia), and tone claim (sem perder o tom humano) are all unchanged from the shipped copy. No mention of "n8n" or any automation-tool name.

---

## 2. Problema / Serviços / Prova — no copy revisions

Skimmed per Step 1 of the task brief for tone consistency with the new Hero register:

- **Problema** (`components/sections/problema.tsx`) — `h2` `Todo canal sem resposta é um pedaço da sua venda se perdendo.` and the three-fragment lede already use the same loss-aversion, present-tense-adjacent register as the new Hero `h1`. No rewrite needed; the two headlines stay distinct (Hero is the compressed hook, Problema unpacks it with named channels) rather than duplicating each other.
- **Serviços** (`components/sections/services.tsx`) — informational/benefit copy (three service cards), not a cinematic hook. Tone is already plain and direct, which is correct for this section's job; no cinematic retrofit is appropriate here.
- **Prova** (`components/sections/prova.tsx`) — same reasoning as Serviços: matter-of-fact trust signals, already honest-by-construction (no fabricated stats), no tone clash with the new Hero.

No fabricated case studies, testimonials, names, logos, or statistics were introduced anywhere in this pass.

---

## Skill passes

### 1. `copywriting`
Drafted the three `h1` candidates against the skill's headline guidance (specific > generic, active > passive, confident > qualified) and quick-quality checklist (no jargon, no buzzwords, no exclamation points). Rejected the gerund construction in the shipped baseline in favor of an active verb (`custa`) per the "active over passive" principle, and kept the subhead's existing active-verb structure (`respondem, qualificam e agendam`) intact.

### 2. `marketing-psychology`
Applied **loss aversion** (losses feel roughly twice as painful as equivalent gains — frame the `h1` around what's already being lost, not a hypothetical future gain) and **present bias/hyperbolic discounting** (leading with `Agora,` grounds the stakes in the reader's current moment rather than an abstract, timeless claim) to choose Candidate B over Candidate A. Rejected Candidate C on the grounds that a mixed metaphor undermines the "unity"/brand-consistency principle — the crosshair motif has to mean the same thing everywhere it appears, or it stops working as a motif.

### 3. `copy-editing`
Ran a targeted sweep (clarity, voice/tone, specificity) across all three `h1` candidates and the subhead: verified Portuguese grammar/accentuation on each, confirmed the comma after `Agora,` is correct (introductory adverbial), checked for filler words (none found — the chosen `h1` is 6 words with no adjectives to cut), and mentally wrapped each `h1` candidate at a narrow mobile viewport vs. a large desktop display-type size to rule out orphaned single-word lines or unbalanced clause breaks. Candidate B's comma gives it one clean, balanced break point at both viewport extremes; Candidate A's longer three-clause structure and Candidate C's relative clause (`que escapa`) both risked a trailing orphan word at narrow widths.

---

## 3. Imagery (Task 2 — Higgsfield generated assets)

Produced via the Higgsfield MCP directly (inline, not delegated — the MCP tools aren't available to a dispatched subagent). Both prompts were art-directed with `design-dna` against the brand's existing tokens rather than a fresh reference analysis (no external screenshot to analyze — the DNA here is the codebase's own `app/globals.css` `@theme` block): ink `#0A0F0D`/`#060907`, signal-green `#2EE6A0`, glow-white `#ECFFF7`, amber `#FFB23E`.

Model note: `recraft_v4_1` was tried first (cheaper at 1.25 credits and supports exact hex-array color input) but returned `job_minimum_basic_plan_required` — not available on the free plan. Fell back to `nano_banana_pro`, the plan's documented default, at 2 credits/image.

| File | Model | Prompt | Credits | Alt text (pt-BR) |
|---|---|---|---|---|
| `public/images/hero-depth.png` | `nano_banana_pro` (resolved to `nano_banana_2`), 16:9, 1k | "Abstract futuristic HUD interface texture, dark near-black background (#0A0F0D), thin glowing signal-green (#2EE6A0) circuit-like linework and sparse holographic grid nodes, faint cyan-white (#ECFFF7) glow highlights, subtle warm amber (#FFB23E) accent glints, nebula-like soft glow clusters, sci-fi command-center atmosphere, high contrast, cinematic depth of field, no text, no logos, no readable UI labels, no human figures or faces, dark vignette corners suitable for compositing behind foreground content" | 2 | "Textura abstrata de circuitos e linhas de sinal em verde sobre fundo escuro, com aglomerados de brilho difuso" |
| `public/images/services-panel.png` | `nano_banana_pro` (resolved to `nano_banana_2`), 4:3, 1k | "Abstract holographic interface panel, dark near-black background (#0A0F0D), thin glowing signal-green (#2EE6A0) geometric grid lines forming a soft rectangular panel silhouette, faint cyan-white (#ECFFF7) specular highlight along one edge, subtle amber (#FFB23E) accent glint, minimal sci-fi data-panel motif, soft depth blur, no text, no logos, no readable UI labels, no numbers, no human figures or faces, dark corners suitable for use as a low-opacity card background" | 2 | "Painel holográfico abstrato em verde-sinal sobre fundo escuro, remetendo à mira da marca Hunter.AI" |

Balance check (Step 4 of the brief): 3 of 7 credits remained after these two generations.

**Update (Task 7 audit):** the `ui-ux-designer` audit flagged the original `hero-depth.png` as off-brand — its purple/blue nebula clusters clash with the ink/signal-green/amber palette and read as generic sci-fi stock imagery rather than an intentional depth layer. Regenerated it with a tightened prompt (`nano_banana_pro`, 16:9, 1k, 2 credits) explicitly excluding purple/blue/magenta and constraining all glow to green/white/amber. The replacement is saved over the same path, `public/images/hero-depth.png` (old file not kept). 1 of 7 credits remains after this regenerate; no further spend planned. `services-panel.png` was not regenerated — the audit called it "genuinely on-brand" as-is.

Both files are decorative/`aria-hidden` depth layers, not focal content — per the design spec they never replace the procedural 3D particle system.

---

## Constraint check

- **No mention of "n8n" or any other automation-tool name anywhere in this document.** The AI offering is described only as "agente de IA humanizado" / "agentes de IA," consistent with `docs/CLAUDE.md`.
- **Zero fabricated testimonials, logos, customer names, or statistics** — the new `h1`/subhead state a consequence (`custa`) and existing operational facts (channels, 24h, human tone), not measured/reported numbers.
- **No new forms, login, or backend calls suggested** — CTA remains the existing `WhatsAppCta` component, unchanged.
- **Facts remain consistent with `PRD.md`** — three services untouched, WhatsApp-only CTA untouched, SMB-owner persona language preserved (no channel added or removed, no new claim about response speed beyond what Prova already states).
- **pt-BR maintained** throughout.
