# Total Redesign — Content, SEO & FAQ Copy Spec

Finalized, verbatim copy for the total-redesign page composition described in `docs/plans/2026-07-24-total-redesign-design.md` (§1 information architecture, §4 FAQ content strategy, §5 SEO plan). This is the single source of truth every later implementation task (Hero/Problema rebuild, Prova/Resultados, FAQ accordion + `FAQPage` JSON-LD, `app/layout.tsx` metadata) pastes from verbatim — no paraphrasing downstream.

Produced with a real pass through all seven mandatory skills — `customer-research`, `marketing-psychology`, `copywriting`, `ai-seo`, `schema`, `copy-editing`, and the reference frameworks in `marketing-strategy-pmm` were consulted for positioning consistency — each invoked live via the `Skill` tool. See "Skill passes" below for what each contributed.

No code changes were made in this task — spec only, per task brief.

---

## 0. Objection map (customer-research + marketing-psychology)

Purchase objections a Brazilian SMB owner (salão, clínica, loja, prestador de serviço) has about "agentes de IA humanizados," identified before writing any copy, used to drive Problema framing and every FAQ answer:

| # | Objection (in the owner's own likely words) | Psychology at play | Where it's addressed |
|---|---|---|---|
| 1 | "IA vai soar robótica e afastar meu cliente" | Status-quo bias — bad chatbot experiences already seen elsewhere | FAQ Q1, Q4; "humanizado" framing throughout |
| 2 | "Não entendo de tecnologia, vou complicar minha vida" | Low perceived ability (BJ Fogg model) kills motivation even when the offer is good | FAQ Q2 |
| 3 | "Quanto tempo até isso realmente funcionar" | Present bias — wants a fast, concrete payoff, not a vague roadmap | FAQ Q3 |
| 4 | "Meu cliente vai perceber que é robô e vai ficar com raiva" | Authenticity/trust, fear of looking unprofessional to their own customers | FAQ Q4 |
| 5 | "Só resolve o WhatsApp ou meu problema é maior que isso" | Completeness doubt — they lose leads on multiple channels, not just one | FAQ Q5 |
| 6 | "Quanto custa isso" (with no price on the page) | Cost uncertainty / mental accounting with no anchor | FAQ Q6 |
| 7 | "Vou ter que trocar de número e perder meu histórico" | Switching-cost aversion, status-quo bias — the WhatsApp number often carries years of reviews/contacts | FAQ Q7 |
| 8 | "Já tenho site, não quero jogar fora o que já constrói" | Sunk-cost sensitivity, effort aversion, fear of losing existing brand/SEO equity | FAQ Q8 |
| 9 (structural) | "Todo mundo perde venda por demora, isso é só balela de vendedor" | Needs the pain made vivid and specific, not generic, or it reads as a sales cliché | Problema section |

Framing principle applied everywhere: **loss aversion** for what's already happening (lost leads, not a hypothetical risk), **effort/risk reduction** for every FAQ answer (zero technical burden, keep your number, upgrade not rebuild), and **honesty over fabricated social proof** for Prova/Resultados — per the hard constraint, no invented stats, testimonials, names, or logos anywhere in this spec.

---

## 1. Hero (`components/sections/hero.tsx`)

| Field | Copy |
|---|---|
| Eyebrow/badge | `Sempre alerta. Sempre no alvo.` |
| `h1` | `Cada minuto de silêncio é uma venda indo embora.` |
| Subhead | `Agentes de IA humanizados da Hunter.AI atendem, qualificam e agendam no WhatsApp, Instagram e site — 24 horas por dia, sem perder o tom humano.` |
| CTA | *(unchanged — existing `WhatsAppCta` component, label `Falar no WhatsApp agora`)* |

**Rationale — eyebrow changed from the shipped `Atendimento lento. Venda perdida.`:** the new IA adds a dedicated Problema section immediately after Hero that now owns the "slow attendance loses sales" framing explicitly. Keeping the old eyebrow verbatim would put nearly the same claim twice within one scroll — a redundancy the copy-editing sweep on Milestone 5 already flagged as a pattern to avoid (stating the same reassurance twice dilutes both instances; here it's the same pain-claim twice). The new badge keeps the tension ("alerta") but ties it to the crosshair/mira brand motif instead of restating what Problema is about to say — giving Hero its own angle before Problema gets specific.

**Rationale — `h1`:** bigger/bolder for the new display type scale (short, single-clause, built to read large), still zero invented numbers/stats — "cada minuto" is a unit of time, not a claim of frequency or measured loss. Keeps the established loss-aversion pattern from the shipped `h1` (`"...o cliente já fechou com o concorrente"`) without repeating it verbatim.

**Rationale — subhead:** near-identical to the shipped subhead (`"...respondem, qualificam e agendam..."` → `"...atendem, qualificam e agendam..."`) because it already tested clean against every copywriting/copy-editing checklist in the Milestone 3 precedent — no jargon, no passive voice, active verbs, specific channels named. "24 horas por dia" is retained as an accurate operational description (the agent runs continuously), not an invented statistic.

---

## 2. Problema (new section, `id="problema"`)

| Field | Copy |
|---|---|
| Eyebrow | `02 — O PROBLEMA` |
| `h2` | `Todo canal sem resposta é um pedaço da sua venda se perdendo.` |
| Lede | `WhatsApp lotado, Instagram esquecido, site mudo — enquanto isso, o cliente já está falando com outro negócio.` |

**Rationale:** two short lines per the design spec's "1-2 lines, tension-building" requirement. The lede's three-channel list (WhatsApp/Instagram/site) is deliberately fragmentary — three short clauses instead of one flowing sentence — to read as *scattered* on the page, echoing the 3D scene's crosshair-fracturing state for this section (§3 of the design spec) without any stage direction in the copy itself. Closes on the same "cliente já está falando com outro negócio" loss-aversion beat the Hero set up, giving Problema the concrete specifics (named channels) that Hero intentionally left abstract.

---

## 3. Serviços (`components/sections/services.tsx`) — no copy revisions

Existing eyebrow/heading/lede/card copy (finalized in `docs/plans/2026-07-23-milestone-3-content-spec.md`) already matches the established voice and needs no rewrite for the redesign. **Renumber only**: eyebrow changes from `02 — O QUE FAZEMOS` to **`03 — O QUE FAZEMOS`** to reflect Problema's insertion as the new section 2 (implementation task's job, noted here so it isn't missed).

## 4. Como funciona (`components/sections/trust.tsx`) — no copy revisions

Existing eyebrow/heading/lede/step copy needs no rewrite. **Renumber only**: eyebrow changes from `03 — COMO FUNCIONA` to **`04 — COMO FUNCIONA`**.

---

## 5. Prova/Resultados (new section, `id="prova"`)

Honest trust signals only — what happens right after someone reaches out, and the human+AI framing. **No fabricated testimonials, logos, names, or statistics anywhere in this section.**

| Field | Copy |
|---|---|
| Eyebrow | `05 — O QUE ESPERAR` |
| `h2` | `Resposta rápida. Decisão importante, sempre com alguém do seu time.` |
| Lede/body | `Assim que o cliente manda mensagem, o agente de IA já responde — sem fila, sem "aguarde um momento". Ele qualifica a conversa, tira dúvida e agenda o que for possível. Quando o assunto pede julgamento humano, alguém do seu time assume dali.` |
| Trust-signal line 1 | `Resposta imediata, em todo canal, o dia inteiro.` |
| Trust-signal line 2 | `IA cuida da repetição. Gente cuida da decisão.` |
| Trust-signal line 3 | `Sem promessa vazia — só o que o agente realmente faz.` |

**Rationale:** the three trust-signal lines were deliberately kept to claims that are true by construction of the product itself (always-on response, human handoff for judgment calls, and a meta-honest statement about not overselling) — nothing that implies an unverified feature (e.g., a client-facing conversation dashboard was considered and cut; it isn't confirmed to exist in the current product scope, and asserting it would be exactly the kind of unverifiable claim the task's hard constraint rules out). This is the section most at risk of drifting into fabricated social proof, so every line was checked against "is this true regardless of which specific client we're talking about" before inclusion.

---

## 6. FAQ (new section, `id="faq"`) — 8 Q&A pairs

Each answer is written **once** here and must be pasted verbatim into both the visible accordion (Task 9) and the `FAQPage` JSON-LD `acceptedAnswer.text` (Task 11) — see JSON-LD block at the end of this section, generated from the exact same strings. Every answer opens with the direct answer in its first sentence (no "depende" as an opening move) per the `ai-seo` skill's extractability guidance, and stays in the 40–60 word range optimal for snippet/answer-engine extraction.

| Field | Copy |
|---|---|
| Eyebrow | `06 — DÚVIDAS` |
| `h2` | `Perguntas frequentes` |

### FAQ — Q1 question
```
Qual a diferença entre o agente de IA humanizado da Hunter.AI e um chatbot comum?
```

### FAQ — Q1 answer (== JSON-LD acceptedAnswer.text)
```
O agente de IA humanizado da Hunter.AI conversa em português natural, entende o contexto da pergunta e responde no tom da sua marca — sem menu de opções travado ou respostas decoradas. Ele qualifica o cliente, tira dúvidas reais e agenda o próximo passo, em vez de só repetir um roteiro fixo como um chatbot tradicional.
```

### FAQ — Q2 question
```
Preciso entender de tecnologia ou programação para usar o agente de IA?
```

### FAQ — Q2 answer (== JSON-LD acceptedAnswer.text)
```
Não. A Hunter.AI configura, testa e coloca o agente de IA no ar por você — você não escreve uma linha de código nem precisa entender como a IA funciona por trás. Seu trabalho é só aprovar o tom de voz e as respostas; a parte técnica é toda nossa.
```

### FAQ — Q3 question
```
Quanto tempo leva para o agente de IA entrar no ar?
```

### FAQ — Q3 answer (== JSON-LD acceptedAnswer.text)
```
O agente de IA entra no ar em poucos dias, não meses. Depois de alinharmos o tom de voz e as informações do seu negócio, ele já pode estar respondendo pelo WhatsApp. O prazo exato depende do escopo do projeto — fale com a gente no WhatsApp para receber uma data para o seu caso.
```

### FAQ — Q4 question
```
O cliente percebe que está falando com uma inteligência artificial?
```

### FAQ — Q4 answer (== JSON-LD acceptedAnswer.text)
```
O agente conversa em linguagem natural, no tom da sua marca, então a experiência não parece com um robô decorado. Quando é relevante ou o cliente pergunta diretamente, o agente é transparente sobre estar automatizando o atendimento — sem esconder isso, mas também sem soar artificial ou repetitivo.
```

### FAQ — Q5 question
```
O agente de IA funciona só no WhatsApp ou também no Instagram e no site?
```

### FAQ — Q5 answer (== JSON-LD acceptedAnswer.text)
```
Funciona nos três: WhatsApp, Instagram e o seu site. O mesmo agente atende o cliente em qualquer um desses canais, mantendo o mesmo tom de voz e o mesmo histórico de conversa — sem você precisar acompanhar cada canal separadamente ou repetir configuração em cada um.
```

### FAQ — Q6 question
```
Como funciona o investimento no agente de IA ou no site?
```

### FAQ — Q6 answer (== JSON-LD acceptedAnswer.text)
```
O investimento é calculado sob medida para cada projeto, conforme o número de canais, a complexidade do site e as integrações necessárias — não existe um valor fixo publicado. Fale com a gente no WhatsApp, conte o que o seu negócio precisa e receba uma proposta sem compromisso.
```

### FAQ — Q7 question
```
Preciso trocar de número de WhatsApp para usar o agente de IA?
```

### FAQ — Q7 answer (== JSON-LD acceptedAnswer.text)
```
Não. O agente de IA passa a atender pelo número de WhatsApp que sua empresa já usa — você não perde conversas, contatos ou o histórico que já construiu com seus clientes. A configuração acontece em cima do que você já tem, sem trocar de número.
```

### FAQ — Q8 question
```
Já tenho um site — dá para só melhorar em vez de refazer tudo do zero?
```

### FAQ — Q8 answer (== JSON-LD acceptedAnswer.text)
```
Sim. Se o seu site já existe mas não converte, a Hunter.AI faz um redesign focado no que não está funcionando, sem jogar fora o que já é seu — domínio, conteúdo, identidade. Você só refaz do zero se, na avaliação, isso for realmente mais rápido e barato do que reformar.
```

### `FAQPage` JSON-LD (verbatim, ready to paste into a `<script type="application/ld+json">` tag — Task 11)

```json
{
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "Qual a diferença entre o agente de IA humanizado da Hunter.AI e um chatbot comum?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "O agente de IA humanizado da Hunter.AI conversa em português natural, entende o contexto da pergunta e responde no tom da sua marca — sem menu de opções travado ou respostas decoradas. Ele qualifica o cliente, tira dúvidas reais e agenda o próximo passo, em vez de só repetir um roteiro fixo como um chatbot tradicional."
      }
    },
    {
      "@type": "Question",
      "name": "Preciso entender de tecnologia ou programação para usar o agente de IA?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Não. A Hunter.AI configura, testa e coloca o agente de IA no ar por você — você não escreve uma linha de código nem precisa entender como a IA funciona por trás. Seu trabalho é só aprovar o tom de voz e as respostas; a parte técnica é toda nossa."
      }
    },
    {
      "@type": "Question",
      "name": "Quanto tempo leva para o agente de IA entrar no ar?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "O agente de IA entra no ar em poucos dias, não meses. Depois de alinharmos o tom de voz e as informações do seu negócio, ele já pode estar respondendo pelo WhatsApp. O prazo exato depende do escopo do projeto — fale com a gente no WhatsApp para receber uma data para o seu caso."
      }
    },
    {
      "@type": "Question",
      "name": "O cliente percebe que está falando com uma inteligência artificial?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "O agente conversa em linguagem natural, no tom da sua marca, então a experiência não parece com um robô decorado. Quando é relevante ou o cliente pergunta diretamente, o agente é transparente sobre estar automatizando o atendimento — sem esconder isso, mas também sem soar artificial ou repetitivo."
      }
    },
    {
      "@type": "Question",
      "name": "O agente de IA funciona só no WhatsApp ou também no Instagram e no site?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Funciona nos três: WhatsApp, Instagram e o seu site. O mesmo agente atende o cliente em qualquer um desses canais, mantendo o mesmo tom de voz e o mesmo histórico de conversa — sem você precisar acompanhar cada canal separadamente ou repetir configuração em cada um."
      }
    },
    {
      "@type": "Question",
      "name": "Como funciona o investimento no agente de IA ou no site?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "O investimento é calculado sob medida para cada projeto, conforme o número de canais, a complexidade do site e as integrações necessárias — não existe um valor fixo publicado. Fale com a gente no WhatsApp, conte o que o seu negócio precisa e receba uma proposta sem compromisso."
      }
    },
    {
      "@type": "Question",
      "name": "Preciso trocar de número de WhatsApp para usar o agente de IA?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Não. O agente de IA passa a atender pelo número de WhatsApp que sua empresa já usa — você não perde conversas, contatos ou o histórico que já construiu com seus clientes. A configuração acontece em cima do que você já tem, sem trocar de número."
      }
    },
    {
      "@type": "Question",
      "name": "Já tenho um site — dá para só melhorar em vez de refazer tudo do zero?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Sim. Se o seu site já existe mas não converte, a Hunter.AI faz um redesign focado no que não está funcionando, sem jogar fora o que já é seu — domínio, conteúdo, identidade. Você só refaz do zero se, na avaliação, isso for realmente mais rápido e barato do que reformar."
      }
    }
  ]
}
```

Notes for Tasks 9/11's implementation:
- `mainEntity` order matches the visible accordion order above — do not reorder one without the other.
- No `aggregateRating`, `review`, or pricing fields anywhere — none of that data exists, and Q6's answer explicitly states no fixed price is published; inventing structured pricing data here would contradict the page's own visible copy.
- This block is separate from the existing `Organization`/`Service` `@graph` in `components/sections/services.tsx` — implement as its own `<script type="application/ld+json">` in the FAQ section component, standard Next.js pattern (see Milestone 3 precedent).

## 7. CTA final (`components/sections/final-cta.tsx`) — no copy revisions

Already finalized in `docs/plans/2026-07-24-milestone-5-content-spec.md` (eyebrow `Comece agora`, `h2` `Sua próxima venda está esperando resposta`, lede, micro-copy). No changes needed for the redesign — the copy is voice-consistent with the new Hero/Problema copy above (same loss-aversion register, same em-dash construction) and doesn't reference any visual element the redesign changes.

---

## 8. SEO copy

| Field | Copy | Length |
|---|---|---|
| **Metadata — title** | `Hunter.AI — Agentes de IA para Atendimento e Sites` | 51 chars (≤60 ✓) |
| **Metadata — description** | `Agentes de IA humanizados atendem seu cliente no WhatsApp, Instagram e site. Criação e redesign de sites para pequenos negócios. Fale no WhatsApp.` | 146 chars (≤155 ✓) |
| **Metadata — OG title** | `Hunter.AI — Atendimento com IA Humanizada e Sites que Convertem` | — |
| **Metadata — OG description** | `A Hunter.AI cria agentes de IA humanizados que atendem, qualificam e agendam no WhatsApp, Instagram e site — além de criar e redesenhar sites que convertem. Fale agora no WhatsApp.` | — |

**Rationale (`ai-seo` + `schema` skills):** title and meta description both lead with the literal service ("Agentes de IA para Atendimento") rather than a brand-only or metaphor-only phrase, so they read as a direct, extractable answer to "o que é a Hunter.AI" for both traditional SERPs and AI answer engines — consistent with the `ai-seo` skill's Pillar 1 (lead every block with a direct statement) and Google's own stance quoted in the loaded skill (write for people, organize for clarity — no separate "AI-only" copy). OG title/description are allowed to be slightly more evocative since they're optimized for social-share click-through rather than SERP snippet truncation, but stay within the same factual claims as the title/description (no numbers, no unverifiable claims).

### Per-section heading hierarchy (for the heading-hierarchy audit, design spec §5)

| Section | Heading level | Text |
|---|---|---|
| Hero | `h1` (single, page-only) | `Cada minuto de silêncio é uma venda indo embora.` |
| Problema | `h2` | `Todo canal sem resposta é um pedaço da sua venda se perdendo.` |
| Serviços | `h2` | `Três formas de parar de perder venda por atendimento e presença digital fracos` *(unchanged)* |
| Serviços cards | `h3` × 3 | `Agentes de IA para atendimento` / `Criação de site` / `Redesign de site` *(unchanged)* |
| Como funciona | `h2` | `Rastrear, mirar, capturar — em três etapas` *(unchanged)* |
| Como funciona steps | `h3` × 3 | `Mapeamos seu negócio` / `Definimos o que faz mais sentido pro seu negócio` / `Vai ao ar — e você acompanha o resultado` *(unchanged)* |
| Prova/Resultados | `h2` | `Resposta rápida. Decisão importante, sempre com alguém do seu time.` |
| FAQ | `h2` | `Perguntas frequentes` |
| FAQ items | `h3` × 8 | The 8 questions listed in §6 above |
| CTA final | `h2` | `Sua próxima venda está esperando resposta` *(unchanged)* |

Confirms single `h1` (Hero only), strictly ordered `h2` per section, `h3` only for repeated card/step/question items within a section — no level skipped.

---

## Skill passes

### 1. `customer-research`
No pre-existing `.agents/product-marketing.md`/research assets exist in this repo, so this was a first-principles objection-mapping pass grounded in the persona already implicit in `docs/CLAUDE.md` (Brazilian SMB owner — salon/clinic/shop/service provider — with no in-house tech or marketing staff). Produced the 8-objection map in §0, each objection phrased in the owner's own likely words per the skill's "capture exact language, not paraphrases" guidance, each tagged to the specific FAQ/section it drives.

### 2. `marketing-psychology`
Applied named mental models per objection: status-quo bias and authenticity concerns (Q1, Q4), the BJ Fogg Behavior Model's ability factor (Q2 — motivation is already high, so the copy's job is removing the "too technical for me" ability barrier), present bias (Q3 — concrete "poucos dias" beats an abstract promise), completeness/loss framing (Q5), cost uncertainty/mental accounting with no anchor (Q6 — resolved by routing to a personal quote rather than inventing a number), switching-cost aversion (Q7), and sunk-cost/effort aversion (Q8). Also used loss aversion (losses feel ~2x as painful as equivalent gains) to frame Problema and the Hero `h1` around what's already being lost, not a hypothetical future gain.

### 3. `copywriting`
Every new string was checked against the skill's Quick Quality Check (jargon, sentences doing too much, passive voice, exclamation points, buzzwords) — none present. Followed the skill's rhetorical-question and specificity-over-vagueness guidance where it fit naturally (FAQ questions are literal, not rhetorical — appropriate for a Q&A format per the skill's page-structure framework, which treats FAQ as "Objection Handling," distinct from the rhetorical-question technique used in Services' card copy). Confirmed every sentence uses active voice and confident, unqualified claims (no "acho que," "talvez," "geralmente").

### 4. `ai-seo`
Applied Pillar 1 (Structure) directly: every FAQ answer opens with the direct answer in its first sentence, targets the skill's 40–60 word optimal extraction range (all 8 answers fall in that band), and questions are phrased the way a person would actually type or ask them (not keyword-stuffed). Followed the skill's explicit Google-stance guidance ("write for people, organize for clarity," don't create AI-only variants) — the FAQ copy is the same text a human reader sees and an AI system extracts, written once. No content was chunked artificially or padded to hit a word count — Q7's answer, for instance, is naturally shorter than Q1's because the question itself needs less unpacking; the skill's own guidance explicitly warns against padding for extraction purposes at the expense of clarity.

### 5. `schema`
Confirmed the core rule this task depends on: schema must accurately represent visible page content, and mismatches between markup and page text are a named common error. Structured the FAQ answers as single-source-of-truth strings (§6) written once and referenced identically in both the visible-copy tables and the `FAQPage` JSON-LD block, so Tasks 9 and 11 cannot drift from each other by construction — there is only one place in this document where each answer's words exist. Verified no `aggregateRating`/`review`/pricing fields were added anywhere, consistent with the skill's "don't markup content that doesn't exist" principle and this project's no-fabricated-data constraint.

### 6. `copy-editing`
Full pt-BR grammar/punctuation sweep on every new string: verified comma placement before coordinating conjunctions where needed (e.g., "quando é relevante... o agente é transparente" reads cleanly without a comma splice), consistent em-dash usage matching the established voice (spaced em dash, same pattern as shipped Hero/Services/Trust copy), no filler words ("muito," "realmente" appears once in Q8 as a genuine qualifier of comparison — "realmente mais rápido," not filler — kept), and every FAQ answer read aloud-checked for a natural line-wrap at typical mobile (~340px) and desktop accordion widths — no orphaned single words, no run-on clauses past ~20 words without a punctuation break.

### `marketing-strategy-pmm` (reference, consulted for positioning consistency)
Cross-checked that Hero/Problema/Prova copy doesn't drift from the three-service positioning already locked in `docs/CLAUDE.md` (agentes de IA / criação de site / redesign de site) — confirmed all three are still addressable from this spec's copy (Prova's human+AI framing and FAQ Q8's redesign-vs-rebuild answer both reinforce the third service explicitly).

---

## Constraint check

- **No mention of "n8n" or any other automation-tool name anywhere in this document.** The AI offering is described only as "agente de IA humanizado" / "agente de IA," consistent with `docs/CLAUDE.md`.
- **Zero fabricated testimonials, logos, customer names, or statistics anywhere** — Prova/Resultados section deliberately limited to claims true by construction of the product (always-on response, human handoff, no overselling), not measured/reported numbers.
- **No fixed pricing published** — FAQ Q6 explicitly states no fixed price exists and routes to WhatsApp for a quote, consistent with the rest of the page never publishing pricing.
- **Title** (`Hunter.AI — Agentes de IA para Atendimento e Sites`, 51 chars) and **meta description** (146 chars) both verified under their respective 60/155-char limits by manual character count above.
- **No `mailto:` or second contact channel introduced** — every FAQ answer that mentions next steps (Q3, Q6) routes to WhatsApp, the sole CTA channel per `docs/CLAUDE.md`.
