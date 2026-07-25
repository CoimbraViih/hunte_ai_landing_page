### Task 10 report: Restyle final CTA, footer refresh, finalize section order

**Files modified:**
- `components/sections/final-cta.tsx`
- `components/layout/site-footer.tsx`
- `app/page.tsx` (verified only — already matched the brief exactly, no diff needed)

#### Step 1 — `id="contato"` contract
Confirmed present and unchanged on the CTA `<section>` (Task 3's contract). Verified `scroll-mt-24` also preserved.

#### Step 2 — Final CTA restyle (visual payoff)
Per the design spec's scene table (`CTA final | Camera pulls back to reveal the full, now-resolved crosshair — visual payoff`), the card was elevated beyond a repeat of the `services.tsx`/`prova.tsx` card treatment (`border-glow/10` + `bg-ink-deep/60`):

- Section background: `bg-gradient-to-b from-ink-deep to-ink` (mirrors `trust.tsx`'s brightening direction — since `faq.tsx` ends on `to-ink-deep`, this section picks up from `ink-deep` and brightens toward `ink`, giving the "camera pulling back into the light" feel).
- Card: `border-glow/20` (vs `border-glow/10` elsewhere), `bg-ink-deep/80` (darker/richer than the `/60` used on other cards), plus `shadow-[0_0_80px_-20px_var(--color-signal)]` — a much larger, more saturated glow than any other section, making this the visually loudest card on the page.
- Radial highlight gradient strengthened (700×380px at 18% opacity vs the original 600×300px at 12%).
- New decorative element: a static, `aria-hidden` SVG "resolved crosshair" (circle + center dot + four converging tick marks) rendered at very low opacity (`text-glow/10`) behind the content — a literal callback to the scene-table's "resolved crosshair" payoff beat. It is intentionally static (no animation) so it needs no `prefers-reduced-motion` branching and can never violate motion-safety.
- Headline promoted from `text-zinc-50` to `text-glow` and from `sm:text-4xl` to `sm:text-5xl`, echoing the Hero's `text-glow` headline treatment (Hero is the only other place `text-glow` is used) to bookend the page visually.
- Copy: left exactly as-is — confirmed via Task 1's report (`§7 CTA final — confirmed no changes needed`), so no copy was touched.
- `WhatsAppCta` usage untouched (still the only interactive contact affordance).

#### Step 3 — Footer refresh (typography/spacing only)
Scoped strictly to spacing/typography, no color/token changes, per the brief's explicit "typography/spacing only" constraint:
- `py-6` → `py-8` (more breathing room as the final element on the page).
- Row `gap-4`/`sm:gap-3` → `gap-5`/`sm:gap-4`.
- Logo group `gap-2` → `gap-2.5`.
- Wordmark: added `tracking-tight`.
- Nav link `gap-6` → `gap-8` (more separation now that the section above it is visually louder).
- Copyright line: added `tracking-wide`.
- No color/border/background classes changed (`border-signal/10`, `bg-ink`, `text-zinc-400`, `text-zinc-300` all preserved as-is).
- The 2 nav links (`Serviços` → `#servicos`, `Como funciona` → `#como-funciona`) are untouched — no new links added, no links removed.

#### Step 4 — `app/page.tsx` section order
Read the existing file before making any change — it already matched the brief's code block exactly:
`ScrollSceneLoader → Hero → Problema → Services → Trust → Prova → Faq → FinalCta`.
No diff was required; left untouched (still included in the commit per the brief's file list for traceability, but git shows no changes to this file).

#### Step 5 — Verification
- `npx eslint components/sections/final-cta.tsx components/layout/site-footer.tsx app/page.tsx` — clean, no warnings/errors.
- `npm run build` (Next.js 16.2.11 / Turbopack) — compiled successfully, TypeScript checked clean, all pages statically prerendered (`/` and `/_not-found`).
- `WhatsAppCta` verified wired identically in `components/sections/hero.tsx` and `components/sections/final-cta.tsx`, both importing `@/components/layout/whatsapp-cta`, which builds the link via `buildWhatsAppLink()` in `lib/whatsapp.ts` → `https://wa.me/5511999999999?text=...`. No "n8n" mention anywhere in either file.
- Footer nav links verified: exactly 2 `<a>` entries in `footerLinks`, `#servicos` and `#como-funciona`, both matching real `id`s already present on `components/sections/services.tsx` (`id="servicos"`) and `components/sections/trust.tsx` (`id="como-funciona"`).

#### Contrast reasoning (new/changed text-on-background pairings only)

| Pairing | Where | Reasoning |
|---|---|---|
| `text-glow` (`#ECFFF7`) on `bg-ink-deep` (`#060907`) | Final CTA `<h2>` | Near-white text on near-black background — relative luminance contrast is extremely high (>15:1), far above the 4.5:1 AA threshold for the headline text. Same pairing already in production use on the Hero `<h1>` against the page's base `ink`/`ink-deep` gradient backdrop, so this is a proven-safe combination, not a novel risk. |
| `text-zinc-400` on `bg-ink-deep/80` (card) over `from-ink-deep to-ink` section gradient | Final CTA body copy + micro-copy | The card overlay is a *darker* semi-transparent layer (`ink-deep` at 80% opacity) sitting on top of a background that only gets *lighter* moving down the gradient (`ink-deep` → `ink`, both very dark tones, ΔL is small). Effective composited background stays within the very-dark range regardless of scroll position, so contrast for `zinc-400` (mid-gray, ~9:1+ against near-black) stays comfortably above 4.5:1 in all cases — no scenario pushes the card lighter than the already-audited `ink` flat background used before this change. |
| `text-glow/10` decorative SVG crosshair | Final CTA background ornament | Not text — purely decorative, `aria-hidden`, excluded from accessibility tree and not subject to contrast requirements. Kept intentionally low-opacity so it can never compete with foreground text for attention or contrast budget. |

No footer text/background pairings changed (only spacing/typography), so no new footer contrast analysis was needed — existing pairings (`text-zinc-400`/`text-zinc-300` on `bg-ink`) are unchanged from the already-approved Milestone 5 footer.

#### Concerns / follow-ups
- None blocking. The `WHATSAPP_NUMBER` placeholder in `lib/whatsapp.ts` (`TODO: replace with real Hunter.AI WhatsApp number`) is a pre-existing placeholder outside this task's scope — flagging for visibility only, not touched here.
- In-browser visual QA (360px no-horizontal-scroll check, live scroll-through of the 3D scene transitions) was not run interactively in this environment; `npm run build` and static output are clean, and all Tailwind classes used are consistent with patterns already verified on other sections in prior tasks.
