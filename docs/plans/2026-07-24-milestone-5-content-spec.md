# Milestone 5 — Final CTA & Footer — Finalized Copy

Content spec for `components/sections/final-cta.tsx` (`id="contato"`) and the footer nav block in `components/layout/site-footer.tsx`, ready to paste verbatim into JSX. Taken through a `copywriting` pass (does this land as a genuine closing CTA — urgency without being pushy, voice-consistent with Hero/Services/Trust) followed by a `copy-editing` pass (pt-BR grammar/punctuation, no filler, no awkward wraps at the card's `max-w-xl` lede width). Source: working draft in `docs/plans/2026-07-24-milestone-5-final-cta-footer-design.md`, itself adapted from `brand/hunter-ai-landing.html#contato` lines 515–531.

## Final CTA (`components/sections/final-cta.tsx`)

| Field | Copy |
|---|---|
| Eyebrow | `Comece agora` |
| `h2` | `Sua próxima venda está esperando resposta` |
| Lede | `Chama a gente no WhatsApp e conta o que seu negócio precisa — agente de IA, site novo ou redesign.` |
| Micro-copy (below CTA button) | `Resposta rápida · sem compromisso` |

## Footer nav (`components/layout/site-footer.tsx`)

| Label | Anchor |
|---|---|
| `Serviços` | `#servicos` |
| `Como funciona` | `#como-funciona` |

## Rationale for changes from the design doc's working draft

- **Lede trimmed from two sentences to one.** The working draft's lede was `Chama a gente no WhatsApp e conta o que seu negócio precisa — agente de IA, site novo ou redesign. A resposta é rápida e sem compromisso.` The second sentence (`A resposta é rápida e sem compromisso`) duplicated the micro-copy line below the button (`Resposta rápida · sem compromisso`) almost word for word — the same reassurance stated twice within a few lines of vertical space reads as filler and dilutes both instances. Cut it from the lede and let the micro-copy be the sole carrier of that reassurance, immediately next to the action it's meant to de-risk (classic zero-risk placement: right at the point of commitment, not upstream of it).
- **Everything else confirmed as-is.** Eyebrow, `h2`, and micro-copy were checked against Hero/Services/Trust's established voice (direct address, concrete stakes, em-dash constructions, no exclamation points, no hype adjectives) and held up without changes:
  - `h2` mirrors Hero's loss-aversion framing (`venda perdida` → `próxima venda... esperando resposta`) without repeating it verbatim, giving the closing section its own angle on the same stake.
  - Lede's remaining sentence uses the same informal imperative register as the CTA button label (`Falar no WhatsApp agora`) and names all three services in the reader's own decision terms (`agente de IA, site novo ou redesign`), matching how Trust's step 02 body already phrases the same choice.
  - Line-wrap check: at `max-w-xl` (~576px) with `text-base sm:text-lg`, the trimmed lede's natural break point falls at the em dash (`...precisa —` / `agente de IA, site novo ou redesign.`), which reads cleanly on two lines with no orphaned single word.
- **Footer nav labels unchanged from the design doc.** `Serviços` and `Como funciona` are pulled directly from the already-shipped section eyebrow/heading (`02 — O QUE FAZEMOS`, `id="como-funciona"` heading `Rastrear, mirar, capturar`) — short, sentence-case, and immediately recognizable as the destination, which is what a nav label needs to be. No copy-pass changes needed.

## Constraint check

- No mention of "n8n" or any other automation-tool name anywhere in the copy above. The AI offering is described only as "agente de IA" / "agentes de IA humanizados para atendimento," consistent with `docs/CLAUDE.md`.
- No `mailto:` or second contact channel introduced — the CTA button (out of scope for this content-only task, already spec'd in the design doc) remains the sole `wa.me` WhatsApp path.
