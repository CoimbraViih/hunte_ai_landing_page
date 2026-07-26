# Task 1 — Copy pass (content spec): implementation report

Factual record of the work done for Task 1 of `docs/plans/2026-07-26-cinematic-v2.md`. The deliverable itself is `docs/plans/2026-07-26-cinematic-v2-content-spec.md` (committed separately, `46efb72`, "docs: finalize cinematic v2 hero copy pass"). This report is a separate, independently-checkable record of what was actually done to produce it — it does not restate or alter the content-spec doc.

## Inputs read before writing anything

- `.superpowers/sdd/2026-07-26-cinematic-v2/task-1-brief.md` — the task's exact requirements.
- `.superpowers/sdd/2026-07-26-cinematic-v2/progress.md` — SDD ledger pointer.
- `PRD.md` (repo root) — source of truth for facts: 3 services (agentes de IA humanizados para atendimento, criação de site, redesign de site), WhatsApp-only CTA (no forms/login), SMB-owner persona, internal note that agents are built with an automation tool that must never be named publicly.
- `components/sections/hero.tsx` — current eyebrow, `h1`, subhead, CTA.
- `components/sections/problema.tsx`, `services.tsx`, `prova.tsx` — skimmed for tone/fact consistency, per Step 1 of the brief.
- `docs/plans/2026-07-24-total-redesign-content-spec.md` — read as a formatting precedent for how this project's content-spec docs are structured (table format, rationale sections, skill-pass section, constraint-check section), so the new spec matches house style.

## Skills invoked (via the `Skill` tool, not informally applied)

### 1. `copywriting`
Invoked with the current Hero eyebrow/h1/subhead and a request for a sharper, more cinematic/present-tense pass leaning into the crosshair/"sempre alerta" motif, for a scripted entrance sequence, with the explicit constraints (no new facts/numbers, no n8n mention, WhatsApp-only CTA, SMB-owner persona). The skill's loaded guidance (active > passive voice, specific > vague, confident > qualified, "Quick Quality Check" for jargon/filler/exclamation points/buzzwords) was applied directly: it's why the gerund construction in the shipped baseline ("indo embora") was replaced with an active verb ("custa") in the chosen candidate, and why the subhead's existing active three-verb structure ("respondem, qualificam e agendam") was kept rather than restructured.

### 2. `marketing-psychology`
Invoked with the same Hero copy plus the specific question of which psychological principles should drive the headline rewrite, given the hard constraint against fabricated stats/testimonials. The loaded reference material's **Loss Aversion / Prospect Theory** entry ("losses feel roughly twice as painful as equivalent gains — frame in terms of what they'll lose by not acting") and **Hyperbolic Discounting / Present Bias** entry ("people strongly prefer immediate... emphasize immediate benefits/stakes over future ones") were the two models actually applied: they're the stated rationale in the content spec for leading the new `h1` with "Agora," (present-moment stakes) and framing silence as an active, ongoing cost ("custa") rather than a general truth. The same skill's "Unity Principle" (shared identity/consistent motif — "one of us" only works if it means the same thing everywhere) is why Candidate C (folding "alvo" directly into the h1) was rejected: it would have made "alvo" mean the opposite of what it means in the existing eyebrow ("sempre no alvo" = the agent hits its target; Candidate C would have made "alvo" the thing that escapes), which breaks the brand motif's internal consistency rather than reinforcing it.

### 3. `copy-editing`
Invoked with three concrete `h1` candidates (the shipped baseline, and two new candidates) plus the subhead, asking specifically for a pt-BR grammar/accentuation check, punctuation check, filler-word check, and a manual mobile (~360px) vs. desktop display-type wrap check for each candidate. This directly produced the elimination criteria used: Candidate A (baseline) was flagged as reading as a general/habitual truth rather than a present-moment high-stakes statement; Candidate C was flagged for the mixed-metaphor clarity risk (compounding the `marketing-psychology` finding above); the chosen candidate ("Agora, cada silêncio custa uma venda.") was confirmed grammatically clean, correctly punctuated (comma after the introductory adverbial "Agora"), free of filler words, and structurally the safest for staged reveal / line-wrap at both viewport extremes (single clean break at the comma, no orphaned trailing word) given its shorter length (6 words vs. the baseline's 8).

## Candidate headlines considered and why the final one was picked

| Candidate | Text | Verdict |
|---|---|---|
| A (shipped baseline) | `Cada minuto de silêncio é uma venda indo embora.` | Kept as the comparison baseline. Correct grammar, but gerund ("indo embora") reads as reflective/habitual rather than present-tense high-stakes; also sits close in register to the Problema `h2` that immediately follows it on the page. |
| B (chosen) | `Agora, cada silêncio custa uma venda.` | Shorter (6 words), leads with "Agora," for a clean first reveal-beat, active verb ("custa") instead of a gerund, single clean clause break at the comma for wrap safety, applies loss-aversion + present-bias framing per `marketing-psychology`, passed the `copy-editing` grammar/wrap check cleanly. |
| C (rejected) | `Cada venda sem resposta é um alvo que escapa.` | Attempted to fold the crosshair/"alvo" motif directly into the h1, but this inverts what "alvo" means in the existing eyebrow (target = what the agent hits, not what escapes) — a mixed metaphor flagged by `copy-editing` as a clarity risk for a non-technical reader, and flagged by `marketing-psychology`'s brand-consistency reasoning as breaking the motif rather than reinforcing it. |

Candidate B was selected as the final `h1`. The eyebrow was reviewed and kept unchanged (`Sempre alerta. Sempre no alvo.` already carries the crosshair motif the brief asked to lean into — rewriting it would have diluted the one line already built around it). The subhead kept every fact unchanged and had one verb swapped (`atendem` → `respondem`) purely to echo the new `h1`'s "silêncio" framing.

## Fact verification

- Cross-checked every claim in the new `h1`/subhead against `PRD.md`: three services unchanged, WhatsApp/Instagram/site channels unchanged, no forms/login/backend implied, no automation-tool name used (public copy stays "agentes de IA humanizados"), no invented numbers or statistics.
- Specifically cross-checked the "24 horas por dia" / always-on claim and the implicit "responds immediately" framing in the new `h1` ("custa uma venda" implies an unanswered channel has a cost) against `components/sections/prova.tsx`, which already makes the explicit claim `Resposta imediata, em todo canal, o dia inteiro.` and `Assim que o cliente manda mensagem, o agente de IA já responde — sem fila...`. The new Hero copy was written to be consistent with, and not to duplicate or exceed, that existing claim — the Hero states a consequence of silence, not a new/faster response-time number, so no new fact was introduced anywhere upstream of where Prova already establishes it.
- Confirmed Problema (`components/sections/problema.tsx`), Serviços (`components/sections/services.tsx`), and Prova required no copy changes: their existing tone/facts were already consistent with the new Hero register, so no edits were made there (documented in the content spec, §2).

## Verification performed

- `npm run build` run in this worktree after the content-spec doc was committed: compiled successfully, TypeScript check passed, all routes (`/`, `/_not-found`, `/opengraph-image`, `/robots.txt`, `/sitemap.xml`) prerendered as static content with no errors. No source code was touched in this task (doc-only), so this build run served as a regression check that nothing was inadvertently broken.
- Confirmed via `git commit` output that `docs/plans/2026-07-26-cinematic-v2-content-spec.md` was the only file changed (1 file changed, 65 insertions(+)).

## Constraint compliance

- No mention of "n8n" or any automation-tool name anywhere in the content-spec doc or this report.
- No fabricated case studies, testimonials, names, logos, or statistics introduced.
- No forms, login, or backend calls suggested; CTA remains the existing WhatsApp-only `WhatsAppCta` component.
- pt-BR maintained throughout.
- All facts cross-checked against `PRD.md` and remain consistent with it.
