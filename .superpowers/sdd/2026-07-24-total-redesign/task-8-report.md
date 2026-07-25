# Task 8 Report — Prova/Resultados section

## Summary

Created `components/sections/prova.tsx` (`<Prova />`, `id="resultados"`) and wired it into
`app/page.tsx` between `<Trust />` and `<FinalCta />` (the FAQ section does not exist yet;
Task 9 will insert `<Faq />` between `<Prova />` and `<FinalCta />`).

## Copy used (verbatim from content spec §5)

- Eyebrow: `05 — O QUE ESPERAR`
- `h2`: `Resposta rápida. Decisão importante, sempre com alguém do seu time.`
- Lede: `Assim que o cliente manda mensagem, o agente de IA já responde — sem fila, sem "aguarde um momento". Ele qualifica a conversa, tira dúvida e agenda o que for possível. Quando o assunto pede julgamento humano, alguém do seu time assume dali.`
- Trust-signal line 1: `Resposta imediata, em todo canal, o dia inteiro.`
- Trust-signal line 2: `IA cuida da repetição. Gente cuida da decisão.`
- Trust-signal line 3: `Sem promessa vazia — só o que o agente realmente faz.`

No paraphrasing — all strings pasted exactly as specified in
`docs/plans/2026-07-24-total-redesign-content-spec.md` §5.

## Fabricated-claims check

Re-read every string against the hard constraint before committing:

- No customer names, logos, testimonials, quotes, or attributed reviews.
- No numeric statistics (conversion rates, response-time numbers, client counts, etc.).
  "24 horas por dia" language from other sections was intentionally NOT reused here —
  the Prova copy itself only says "o dia inteiro" (operational description, not a stat).
- The three trust-signal lines are all true-by-construction claims about how the product
  works (always-on response, human handoff for judgment calls, an explicit anti-overselling
  statement) — none imply a specific unverified feature or measured result.
- The content spec's own rationale (§5) explicitly documents that a "client-facing dashboard"
  idea was considered and cut for the same reason — confirms the spec author already applied
  this constraint; nothing in the delivered copy needed to be flagged or altered.

Conclusion: no fabricated claims present; none introduced during implementation.

## Contrast reasoning

All text/background pairings in `prova.tsx` reuse combinations already shipped and used
identically in `trust.tsx` / `services.tsx` (same section family, same review already covered
in prior milestones) rather than introducing new pairings:

- `text-zinc-50` (heading) on `bg-gradient-to-b from-ink (#0A0F0D) to-ink-deep (#060907)` —
  near-white on near-black, well over 4.5:1 (same pairing as every other section heading).
- `text-zinc-400` (lede paragraph, body-sized text) on the same ink/ink-deep gradient — this
  exact pairing is already used for lede/body copy in `trust.tsx` and `services.tsx` against
  the same two background tones; not a new combination, so no new contrast risk introduced.
- `text-amber` (#FFB23E) eyebrow badge on `bg-white/5` (near-transparent over ink) — identical
  markup/classes to the eyebrow badges in `trust.tsx`, `services.tsx`, `final-cta.tsx`; amber
  on near-black comfortably clears 4.5:1 and is an established, previously-audited pairing.
  Not touched or modified in this task.
- Trust-signal card text: `text-zinc-300` (lighter than the `zinc-400` used for lede body) on
  `bg-ink-deep/60` — deliberately chosen lighter than `zinc-400` specifically because it's a
  smaller card context; `zinc-300` on `ink-deep` is lighter than `zinc-400` on `ink-deep`
  (already-acceptable pairing), so contrast is provably higher, not a new lower-contrast risk.
- Icon glyphs: `text-signal` (#2EE6A0) inside a `bg-signal/10` circle with `border-signal/20` —
  identical token combination to the service-card icon treatment in `services.tsx`; decorative/
  `aria-hidden`, not relied on for text contrast.

No new color tokens were invented; every pairing here was already vetted in an existing,
shipped section of the same redesign. Per the Task 6 lesson (flag contrast reasoning whenever
changing text color alongside a background/surface change), the only "new" surface introduced
is the trust-signal `bg-ink-deep/60` card — but it reuses the exact `border-glow/10 bg-ink-deep/60`
card recipe already used in `services.tsx`'s `<Card>` component, just without the `Card` primitive
wrapper (kept as a plain semantic `<li>` per the brief's "non-card-grid" structural steer while
still giving each trust signal visual separation) — same background token, same evaluated
contrast outcome.

## Verification

- `npm run build` — clean, static prerender succeeded, no TypeScript errors.
- `npx eslint components/sections/prova.tsx app/page.tsx` — no errors, no warnings.
- Manual re-read of all copy against the hard constraint (see above) — pass.
- `usePrefersReducedMotion`/`motionKey` pattern implemented identically to `trust.tsx`/`problema.tsx`
  precedent (remount via `key={...-${motionKey}}`, `initial={prefersReducedMotion ? false : "hidden"}`).

## Concerns / notes for future tasks

- `id="resultados"` implemented exactly as required by Task 3's ScrollTrigger contract — not
  renamed to `"prova"` despite the content spec header using `id="prova"` in its own section
  title; the task brief explicitly overrides this to `#resultados` and that took precedence.
- Section background continues the alternating ink/ink-deep gradient direction established by
  `services.tsx` (`ink → ink-deep`) so that Task 9's `<Faq />`, inserted next, should continue
  the alternation (`ink-deep → ink`) to keep the visual rhythm consistent before `<FinalCta />`'s
  flat `bg-ink`.
