"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { motion, type Variants } from "framer-motion";
import { WhatsAppCta } from "@/components/layout/whatsapp-cta";
import { usePrefersReducedMotion } from "@/hooks/use-prefers-reduced-motion";
import { HERO_HEADLINE_REVEAL_S } from "@/lib/motion-constants";

// Retimed (from an original 0.12s/0.5s pairing) so the badge/headline/subhead/
// CTA entrance reads as one continuous beat with the ~2.2s camera dolly +
// headline wipe, instead of finishing in ~1s while the camera is still
// arriving. With 4 staggered items (badge, headline, subhead, CTA) at 0.5s
// apart and a 0.7s item duration, the last item (CTA) lands at
// 3 * 0.5 + 0.7 = 2.2s ≈ HERO_INTRO_DURATION_S.
const containerVariants: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.5,
    },
  },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 12 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: "easeOut" } },
};

export function Hero() {
  const { prefersReducedMotion, motionKey } = usePrefersReducedMotion();
  const [parallax, setParallax] = useState({ x: 0, y: 0 });
  const rafRef = useRef<number | null>(null);

  // The scanline sweep bar animates via `transform: translateX` instead of
  // `left` (a layout-triggering property) for perf. A transform's `%` value
  // resolves against the animated element's OWN box, not its parent, so a
  // percentage can't reproduce "travel 130% of the headline wrapper's width"
  // the way `left`'s percentage did — the wrapper's pixel width is measured
  // here once (on mount) and used to compute an equivalent pixel-based
  // translation distance, keeping the same off-screen-left to
  // off-screen-right visual sweep.
  const sweepWrapperRef = useRef<HTMLDivElement>(null);
  const [sweepDistance, setSweepDistance] = useState(0);

  useLayoutEffect(() => {
    if (prefersReducedMotion || !sweepWrapperRef.current) return;
    const el = sweepWrapperRef.current;
    const measure = () => setSweepDistance(el.offsetWidth * 1.3); // -15% -> 115% = 130% of width
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(el);
    return () => observer.disconnect();
  }, [prefersReducedMotion]);

  useEffect(() => {
    if (prefersReducedMotion || !window.matchMedia("(pointer: fine)").matches) {
      return;
    }

    function handleMouseMove(event: MouseEvent) {
      const mouseX = event.clientX - window.innerWidth / 2;
      const mouseY = event.clientY - window.innerHeight / 2;
      if (rafRef.current !== null) {
        cancelAnimationFrame(rafRef.current);
      }
      rafRef.current = requestAnimationFrame(() => {
        setParallax({ x: mouseX * -0.02, y: mouseY * -0.02 });
      });
    }

    window.addEventListener("mousemove", handleMouseMove);
    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      if (rafRef.current !== null) {
        cancelAnimationFrame(rafRef.current);
      }
    };
  }, [prefersReducedMotion]);

  // Reduced motion (or a coarse pointer) always renders at rest, regardless
  // of whatever the parallax state last held — computed at render time so
  // no effect needs to reset it.
  const appliedParallax = prefersReducedMotion ? { x: 0, y: 0 } : parallax;

  return (
    <section
      id="hero"
      className="relative flex min-h-screen items-center overflow-hidden pt-20"
    >
      {/*
        Subtle scrim: a small legibility safety margin for the text column
        against the particle field, not a wash over the whole scene — Hero is
        the flagship 3D moment, so this stays much lighter than the
        from-ink/75+ overlays used on every other section. It's a radial
        gradient centered on the text column (not a flat full-section band)
        so the particle effect stays fully visible at the edges/top/bottom.
        Ellipse widened slightly (65%/55% -> 70%/60%) for a safer contrast
        margin against the headline/subhead text, including near-edge wraps.
      */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_70%_60%_at_50%_50%,color-mix(in_srgb,var(--color-ink)_38%,transparent)_0%,transparent_72%)]"
      />

      <motion.div
        key={motionKey}
        initial={prefersReducedMotion ? false : "hidden"}
        animate="visible"
        variants={containerVariants}
        className="relative z-10 mx-auto flex max-w-5xl flex-col items-center gap-6 px-6 text-center"
      >
        <div
          style={{
            transform: `translate(${appliedParallax.x}px, ${appliedParallax.y}px)`,
          }}
          className="flex flex-col items-center gap-6"
        >
          <motion.span
            variants={itemVariants}
            className="inline-flex items-center rounded-full border border-white/10 bg-white/5 px-4 py-1.5 font-mono text-xs uppercase tracking-widest text-amber backdrop-blur-sm"
          >
            Sempre alerta. Sempre no alvo.
          </motion.span>

          <motion.div
            ref={sweepWrapperRef}
            className="relative overflow-hidden py-2"
            initial={
              prefersReducedMotion
                ? false
                : { clipPath: "inset(0 100% 0 0)", opacity: 0 }
            }
            animate={{ clipPath: "inset(0 0% 0 0)", opacity: 1 }}
            transition={{
              clipPath: { duration: HERO_HEADLINE_REVEAL_S, ease: [0.16, 1, 0.3, 1] },
              // Slightly shorter than the clip-path wipe so the fade is
              // fully resolved just before the wipe finishes revealing the
              // last of the text, instead of waiting on the 0.5s-per-item
              // badge/subhead/CTA stagger (which wouldn't start the h1's
              // opacity until t=0.5s — long after the wipe is mostly done).
              opacity: { duration: HERO_HEADLINE_REVEAL_S * 0.85, ease: "easeOut" },
            }}
          >
            <h1 className="text-display-xl text-balance font-display font-semibold text-glow">
              Agora, cada silêncio custa uma venda.
            </h1>
            <motion.span
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 left-[-15%] w-24 bg-gradient-to-r from-transparent via-glow/70 to-transparent mix-blend-screen"
              initial={prefersReducedMotion ? { opacity: 0 } : { x: 0, opacity: 0 }}
              animate={
                prefersReducedMotion
                  ? { opacity: 0 }
                  : { x: sweepDistance, opacity: [0, 1, 0] }
              }
              transition={{ duration: HERO_HEADLINE_REVEAL_S, ease: "easeInOut" }}
            />
          </motion.div>

          <motion.p
            variants={itemVariants}
            className="max-w-2xl font-body text-base leading-relaxed text-zinc-400 sm:text-lg"
          >
            Agentes de IA humanizados da <span className="text-signal">Hunter.AI</span>{" "}
            respondem, qualificam e agendam no WhatsApp, Instagram e site — 24
            horas por dia, sem perder o tom humano.
          </motion.p>
        </div>

        <motion.div variants={itemVariants}>
          <WhatsAppCta
            label="Falar no WhatsApp agora"
            className="mt-2 px-6 py-3 text-base sm:px-8 sm:py-4 sm:text-lg"
          />
        </motion.div>
      </motion.div>
    </section>
  );
}
