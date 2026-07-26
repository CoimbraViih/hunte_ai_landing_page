"use client";

import { motion, type Variants } from "framer-motion";
import { WhatsAppCta } from "@/components/layout/whatsapp-cta";
import { usePrefersReducedMotion } from "@/hooks/use-prefers-reduced-motion";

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
  const { prefersReducedMotion, motionKey } = usePrefersReducedMotion();

  return (
    <section
      id="contato"
      className="scroll-mt-24 bg-gradient-to-b from-ink-deep/85 to-ink/78 py-24 sm:py-32"
    >
      <div className="mx-auto max-w-4xl px-6">
        <div className="relative overflow-hidden rounded-3xl border border-glow/20 bg-ink-deep/80 px-6 py-14 text-center shadow-[0_0_80px_-20px_var(--color-signal)] backdrop-blur-sm sm:px-16 sm:py-20">
          {/* Payoff radial glow — the brightest, most saturated moment on the
              page, echoing the "camera pulls back to reveal the resolved
              crosshair" beat from the 3D scene table. */}
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                "radial-gradient(700px 380px at 50% 0%, rgba(46,230,160,0.18), transparent 70%)",
            }}
          />

          {/* Decorative resolved crosshair — purely ornamental, low-opacity,
              static (no motion) so it stays safe under prefers-reduced-motion. */}
          <svg
            aria-hidden
            viewBox="0 0 200 200"
            className="pointer-events-none absolute left-1/2 top-1/2 h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/2 text-glow/10 sm:h-[520px] sm:w-[520px]"
          >
            <circle cx="100" cy="100" r="70" stroke="currentColor" strokeWidth="0.75" fill="none" />
            <circle cx="100" cy="100" r="4" fill="currentColor" />
            <line x1="100" y1="0" x2="100" y2="60" stroke="currentColor" strokeWidth="0.75" />
            <line x1="100" y1="140" x2="100" y2="200" stroke="currentColor" strokeWidth="0.75" />
            <line x1="0" y1="100" x2="60" y2="100" stroke="currentColor" strokeWidth="0.75" />
            <line x1="140" y1="100" x2="200" y2="100" stroke="currentColor" strokeWidth="0.75" />
          </svg>

          <motion.div
            // `motionKey` is a one-time latch (see usePrefersReducedMotion's
            // doc comment): it forces exactly one remount, at the moment the
            // OS preference first resolves post-hydration, so this section's
            // `initial` is evaluated with the correct value even if it loads
            // with `prefers-reduced-motion: reduce` already set. It does NOT
            // remount again on later, live toggles of the OS setting, so a
            // preference change while this section is already on screen
            // won't cause a jarring re-fade-in.
            key={motionKey}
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
              className="mt-6 font-display text-3xl font-semibold tracking-tight text-glow sm:text-5xl"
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
