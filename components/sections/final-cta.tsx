"use client";

import { useLayoutEffect, useState } from "react";
import { motion, type Variants } from "framer-motion";
import { WhatsAppCta } from "@/components/layout/whatsapp-cta";

const containerVariants: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.12,
    },
  },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 12 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
};

export function FinalCta() {
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  useLayoutEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");

    function handleChange() {
      setPrefersReducedMotion(media.matches);
    }

    handleChange();
    media.addEventListener("change", handleChange);
    return () => media.removeEventListener("change", handleChange);
  }, []);

  return (
    <section id="contato" className="scroll-mt-24 bg-ink py-24 sm:py-32">
      <div className="mx-auto max-w-4xl px-6">
        <div className="relative overflow-hidden rounded-3xl border border-signal/15 bg-white/[0.02] px-6 py-11 text-center sm:px-16 sm:py-16">
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                "radial-gradient(600px 300px at 50% 0%, rgba(46,230,160,0.12), transparent 70%)",
            }}
          />

          <motion.div
            // Remount on the very first render where prefersReducedMotion is
            // measured: Framer Motion only reads `initial` at mount time, so
            // without a fresh mount here, a reduced-motion user would still
            // briefly get the "hidden" starting state applied before the
            // layout-effect state update lands (visible as a flash, or as a
            // full stagger animation once scrolled into view). The key
            // forces a clean remount with the correct `initial` the instant
            // the media query is known, before first paint.
            key={prefersReducedMotion ? "reduced-motion" : "motion"}
            initial={prefersReducedMotion ? false : "hidden"}
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={containerVariants}
            className="relative z-10 flex flex-col items-center"
          >
            <motion.span
              variants={itemVariants}
              className="inline-flex items-center rounded-full border border-white/10 bg-white/5 px-4 py-1.5 font-mono text-xs uppercase tracking-widest text-amber backdrop-blur-sm"
            >
              Comece agora
            </motion.span>

            <motion.h2
              variants={itemVariants}
              className="mt-6 font-display text-3xl font-semibold tracking-tight text-zinc-50 sm:text-4xl"
            >
              Sua próxima venda está esperando resposta
            </motion.h2>

            <motion.p
              variants={itemVariants}
              className="mx-auto mt-4 max-w-xl font-body text-base text-zinc-400 sm:text-lg"
            >
              Chama a gente no WhatsApp e conta o que seu negócio precisa —
              agente de IA, site novo ou redesign.
            </motion.p>

            <motion.div variants={itemVariants} className="mt-9">
              <WhatsAppCta label="Falar no WhatsApp agora" />
            </motion.div>

            <motion.p
              variants={itemVariants}
              className="mt-4 font-body text-xs text-zinc-400"
            >
              Resposta rápida · sem compromisso
            </motion.p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
