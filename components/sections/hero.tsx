"use client";

import { useEffect, useRef, useState } from "react";
import { motion, type Variants } from "framer-motion";
import { WhatsAppCta } from "@/components/layout/whatsapp-cta";
import { usePrefersReducedMotion } from "@/hooks/use-prefers-reduced-motion";
import { HERO_INTRO_DURATION_S } from "@/lib/motion-constants";

const containerVariants: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.12,
    },
  },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 12 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
};

export function Hero() {
  const { prefersReducedMotion, motionKey } = usePrefersReducedMotion();
  const [parallax, setParallax] = useState({ x: 0, y: 0 });
  const rafRef = useRef<number | null>(null);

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
      */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_65%_55%_at_50%_50%,color-mix(in_srgb,var(--color-ink)_38%,transparent)_0%,transparent_72%)]"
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
            className="relative overflow-hidden py-1"
            initial={prefersReducedMotion ? false : { clipPath: "inset(0 100% 0 0)" }}
            animate={{ clipPath: "inset(0 0% 0 0)" }}
            transition={{ duration: HERO_INTRO_DURATION_S * 0.7, ease: [0.16, 1, 0.3, 1] }}
          >
            <motion.h1
              variants={itemVariants}
              className="text-display-xl text-balance font-display font-semibold text-glow"
            >
              Agora, cada silêncio custa uma venda.
            </motion.h1>
            <motion.span
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 w-24 bg-gradient-to-r from-transparent via-glow/70 to-transparent mix-blend-screen"
              initial={prefersReducedMotion ? false : { left: "-15%", opacity: 0 }}
              animate={{ left: "115%", opacity: [0, 1, 0] }}
              transition={{ duration: HERO_INTRO_DURATION_S * 0.7, ease: "easeInOut" }}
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
