"use client";

import { useEffect, useRef, useState } from "react";
import { motion, type Variants } from "framer-motion";
import { WhatsAppCta } from "@/components/layout/whatsapp-cta";
import { usePrefersReducedMotion } from "@/hooks/use-prefers-reduced-motion";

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

          <motion.h1
            variants={itemVariants}
            className="text-display-xl text-balance font-display font-semibold text-glow"
          >
            Cada minuto de silêncio é uma venda indo embora.
          </motion.h1>

          <motion.p
            variants={itemVariants}
            className="max-w-2xl font-body text-base leading-relaxed text-zinc-400 sm:text-lg"
          >
            Agentes de IA humanizados da <span className="text-signal">Hunter.AI</span>{" "}
            atendem, qualificam e agendam no WhatsApp, Instagram e site — 24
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
