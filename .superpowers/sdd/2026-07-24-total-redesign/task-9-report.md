# Task 9 Report: FAQ section + FAQPage JSON-LD

## Summary

Added `components/sections/faq.tsx` (new `<Faq />` section, `id="faq"`) and wired it into
`app/page.tsx` between `<Prova />` and `<FinalCta />`. Added `components/ui/accordion.tsx` via
the shadcn CLI (`npx shadcn@latest add accordion`), consistent with how `card` was added in
Milestone 3 — this project's shadcn config (`components.json`, `style: "base-nova"`) resolves
primitives on top of `@base-ui/react` rather than Radix, so the generated accordion imports
`Accordion as AccordionPrimitive from "@base-ui/react/accordion"` (new direct dependency,
`@base-ui/react@^1.6.0`, already added to `package.json`/`package-lock.json` by the CLI run).

## Files changed

- `components/ui/accordion.tsx` — new, shadcn-generated primitive (`Accordion`, `AccordionItem`,
  `AccordionTrigger`, `AccordionContent`), unmodified from the CLI output.
- `components/sections/faq.tsx` — new, the FAQ section + JSON-LD.
- `app/page.tsx` — added `import { Faq } from "@/components/sections/faq"` and `<Faq />` between
  `<Prova />` and `<FinalCta />`.

## Single source of truth (Step 3 requirement)

Both the visible accordion and the JSON-LD are generated from one local `faqEntries` array in
`components/sections/faq.tsx` — no hand-duplicated copy:

```ts
type FaqEntry = { question: string; answer: string };

const faqEntries: FaqEntry[] = [
  { question: "Qual a diferença entre o agente de IA humanizado da Hunter.AI e um chatbot comum?", answer: "..." },
  // ...8 entries total, verbatim from docs/plans/2026-07-24-total-redesign-content-spec.md §6
];

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqEntries.map((entry) => ({
    "@type": "Question",
    name: entry.question,
    acceptedAnswer: { "@type": "Answer", text: entry.answer },
  })),
};
```

**Visible consumer** (accordion):

```tsx
{faqEntries.map((entry, index) => (
  <AccordionItem value={`item-${index}`} ...>
    <AccordionTrigger ...><h3>{entry.question}</h3></AccordionTrigger>
    <AccordionContent ...>{entry.answer}</AccordionContent>
  </AccordionItem>
))}
```

**JSON-LD consumer**:

```tsx
<script
  type="application/ld+json"
  dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
/>
```

Both read `entry.question` / `entry.answer` from the exact same `faqEntries` array — they cannot
drift apart by construction, matching the pattern the content spec calls for.

## Deviations from the literal brief text (and why)

- **No `type="single"` / `collapsible` props on `<Accordion>`.** The brief's wording assumes
  Radix's accordion API. This project's shadcn setup (`components.json` → `style: "base-nova"`)
  generates `@base-ui/react`-backed primitives instead, and Base UI's `AccordionRoot` has no
  `type`/`collapsible` props — TypeScript rejected them (confirmed via
  `node_modules/@base-ui/react/accordion/root/AccordionRoot.d.ts`). Base UI's default behavior
  (`multiple: false`) is single-open-at-a-time and independently collapsible (clicking an open
  item's trigger closes it), which is functionally equivalent to Radix's `type="single"
  collapsible`. No behavior was overridden or disabled — this is simply the correct API surface
  for the primitive this repo's shadcn config actually generates.
- **Wrapped each accordion question in an `<h3>`** inside `AccordionTrigger` (brief didn't specify
  this explicitly, only "8 `AccordionItem`s using Task 1's exact question/answer strings"). Added
  it because the content spec's heading-hierarchy table (§8) explicitly requires `h3 × 8` for FAQ
  items, matching the same pattern the spec calls "no level skipped." `<h3>` nested inside the
  trigger `<button>` is valid HTML (heading elements aren't "interactive content") and is a common
  accessible pattern — screen readers still announce the button role with the heading as its
  accessible name.

## Verification

1. **Build**: `npm run build` — compiled and type-checked clean, static prerender succeeded (no
   errors after fixing the `type`/`collapsible` prop mismatch above).
2. **Lint**: `npx eslint components/sections/faq.tsx app/page.tsx` — no output, clean.
3. **Keyboard navigation**: `AccordionTrigger`/`AccordionItem`/`AccordionContent` are used
   unmodified from the shadcn-generated `components/ui/accordion.tsx` (only Tailwind class
   overrides were added via `className`, no behavior/prop overrides, no custom `onKeyDown`, no
   `tabIndex` changes). Base UI's accordion trigger renders a real `<button>` with built-in
   Tab/Enter/Space support and `aria-expanded`/`aria-controls` wiring — unchanged from the library
   default.
4. **JSON-LD well-formedness**: extracted the `faqEntries` array from the file at runtime,
   rebuilt the exact `faqSchema` shape, ran it through `JSON.stringify` → `JSON.parse` — parsed
   without error, `mainEntity.length === 8`, and `mainEntity[0].name === faqEntries[0].question`
   confirmed `true` (spot-checked the parity mechanism; by construction every entry uses the same
   mapping).
5. **"n8n" check**: `grep -i "n8n" components/sections/faq.tsx` → no matches (exit code 1 =
   not found) across all 8 answers.

## Accessibility / contrast notes

- Question text: `text-zinc-50` (`#fafafa`) on the section's `bg-gradient-to-b from-ink to-ink-deep`
  (near-black) — contrast far exceeds 4.5:1.
- Answer text: `text-zinc-400` (`#a1a1aa`) on the same dark background — contrast comfortably
  exceeds 4.5:1 (same token already used for body copy in `prova.tsx`/`services.tsx`).
- Eyebrow badge: `text-amber` on `bg-white/5` over the dark section background — reuses the exact
  established pattern from `problema.tsx`/`prova.tsx`/`services.tsx`, no new color pairing
  introduced.
- No new interactive-target-size risk: `AccordionTrigger`'s `py-5` padding plus full-width row
  keeps the tap target comfortably above 24×24px (WCAG 2.2 §2.5.8).

## Global constraints check

- No forms/backend/second contact channel introduced.
- Zero "n8n" mentions (verified above).
- Brand core tokens (`bg-ink-deep`, `border-glow`, `text-glow`/`text-amber`, `font-display`/
  `font-body`) reused as-is, no new tokens invented.

## Commit

Files staged: `components/sections/faq.tsx`, `app/page.tsx`, `components/ui/accordion.tsx`,
this report (force-added). Commit message: `feat: add FAQ section with FAQPage schema`.
