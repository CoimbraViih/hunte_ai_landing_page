# Task 11 — SEO Technical Pass — Report

## Scope

Applied the changes prepared by the prior `seo-specialist` audit agent, re-verified copy against
`docs/plans/2026-07-24-total-redesign-content-spec.md` §8 (the authoritative source), and validated
via build/lint/manual endpoint checks.

## Audit findings (restated, both verified independently in this pass)

### 1. Heading hierarchy — no fixes needed

Confirmed across all 7 section components:

| File | Heading | Level | Text |
|---|---|---|---|
| `components/sections/hero.tsx` | Hero title | `h1` (single instance on the page) | "Cada minuto de silêncio é uma venda indo embora." |
| `components/sections/problema.tsx` | Section heading | `h2` | "Todo canal sem resposta é um pedaço da sua venda se perdendo." |
| `components/sections/services.tsx` | Section heading | `h2` | "Três formas de parar de perder venda por atendimento e presença digital fracos" |
| `components/sections/services.tsx` | 3 service cards | `h3` × 3 | Agentes de IA / Criação de site / Redesign de site |
| `components/sections/trust.tsx` | Section heading | `h2` | "Rastrear, mirar, capturar — em três etapas" |
| `components/sections/trust.tsx` | 3 process steps | `h3` × 3 | Mapeamos... / Definimos... / Vai ao ar... |
| `components/sections/prova.tsx` | Section heading | `h2` | "Resposta rápida. Decisão importante, sempre com alguém do seu time." |
| `components/sections/faq.tsx` | Section heading | `h2` | "Perguntas frequentes" |
| `components/sections/faq.tsx` | 8 FAQ items | `h3` × 8 | The 8 questions per content spec §6 |
| `components/sections/final-cta.tsx` | Section heading | `h2` | "Sua próxima venda está esperando resposta" |

Grep-verified via `<h1\|h2\|h3` across `components/sections/*.tsx`: exactly one `h1` (hero.tsx line 82),
one `h2` per section (problema:75, services:132, trust:75, prova:68, faq:128, final-cta:75), `h3`
used only for repeated items within a section (services cards ×3, trust steps ×3, faq questions ×8).
No `h4`+ present anywhere, no skipped levels. **No changes required.**

### 2. JSON-LD — well-formed and consistent, no fixes needed

- `components/sections/services.tsx` (`serviceSchema`, lines 8–55): `@graph` with one `Organization`
  (`@id: https://hunterai.com.br/#organization`, `url: https://hunterai.com.br`) and three `Service`
  nodes (Agentes de IA / Criação de site / Redesign de site), each referencing the Organization via
  `@id` and carrying matching `areaServed`/`serviceType`. Domain placeholder `hunterai.com.br` is used
  consistently across every `@id`/`url` field. **Confirmed no change needed — left untouched per brief.**
- `components/sections/faq.tsx`: `FAQPage` JSON-LD present, built from the same 8 question/answer
  strings rendered visibly in the accordion (single-source-of-truth per content spec §5, "schema"
  skill pass) — no drift between markup and visible copy.
- Cross-check: both blocks use `Hunter.AI` as the organization/brand name and `hunterai.com.br` as the
  placeholder domain — consistent with each other and with the new `app/layout.tsx` metadata
  (`metadataBase`, `canonical`, `openGraph.url`) and `app/sitemap.ts`/`app/robots.ts` (same domain).

## Changes applied

### `app/layout.tsx`
Replaced the bare `title`/`description` metadata export with a full `Metadata` object: `metadataBase`,
`title`, `description`, `alternates.canonical`, `openGraph` (title/description/url/siteName/locale
`pt_BR`/type `website`), and `twitter` (`summary_large_image` card + title/description). Copy verified
string-for-string against content spec §8 — no discrepancies found between the brief's paste and the
spec; applied as given. All other exports/imports/JSX in the file left untouched.

### `app/sitemap.ts` (new)
File-convention sitemap (`MetadataRoute.Sitemap`) returning the single root URL
(`https://hunterai.com.br`) with `lastModified: new Date()`, `changeFrequency: "monthly"`,
`priority: 1` — matches the Next.js docs convention at
`node_modules/next/dist/docs/01-app/03-api-reference/03-file-conventions/01-metadata/sitemap.md`.

### `app/robots.ts` (new)
File-convention robots (`MetadataRoute.Robots`) allowing all user agents on `/` and pointing `sitemap`
at `https://hunterai.com.br/sitemap.xml` — matches the Next.js docs convention at
`.../01-metadata/robots.md`.

### `components/sections/services.tsx`
Not touched — audit reconfirmed the JSON-LD already uses the correct `hunterai.com.br` placeholder
domain consistently; no discrepancy with Task 1's confirmed placeholder.

## Verification

1. **`npm run build`** — clean. Next.js 16.2.11 (Turbopack), compiled successfully, TypeScript check
   passed, all routes generated as static, including the two new routes:
   ```
   Route (app)
   ┌ ○ /
   ├ ○ /_not-found
   ├ ○ /robots.txt
   └ ○ /sitemap.xml
   ```
2. **Dev server manual check** — started `npm run dev`, then:
   - `curl localhost:3000/sitemap.xml` → valid XML with `<loc>https://hunterai.com.br</loc>`,
     `<changefreq>monthly</changefreq>`, `<priority>1</priority>`.
   - `curl localhost:3000/robots.txt` → `User-Agent: *` / `Allow: /` / `Sitemap: https://hunterai.com.br/sitemap.xml`.
   Dev server stopped after verification.
3. **`npx eslint app/layout.tsx app/sitemap.ts app/robots.ts`** — clean, zero warnings/errors.

## Concerns / notes

- No Next.js "breaking change" from `AGENTS.md`'s warning affected this task — checked
  `node_modules/next/dist/docs/01-app/02-guides/upgrading/version-15.md` and `version-16.md`; the only
  metadata-related breaking changes concern `params` becoming a Promise in `generateImageMetadata`/
  dynamic route contexts, which don't apply to this project's static root `metadata` export,
  `sitemap.ts`, or `robots.ts` (no dynamic `params` involved anywhere here).
- `hunterai.com.br` remains a placeholder domain (not yet a registered/live domain, per Task 1) — will
  need a project-wide find/replace when the real domain is finalized, across `app/layout.tsx`,
  `app/sitemap.ts`, `app/robots.ts`, and `components/sections/{services,faq}.tsx`.
