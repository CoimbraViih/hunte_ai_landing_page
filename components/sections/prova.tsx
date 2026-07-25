"use client";

import { motion, type Variants } from "framer-motion";
import { Clock, ShieldCheck, Users, type LucideIcon } from "lucide-react";
import { usePrefersReducedMotion } from "@/hooks/use-prefers-reduced-motion";

type TrustSignal = {
  icon: LucideIcon;
  text: string;
};

const trustSignals: TrustSignal[] = [
  {
    icon: Clock,
    text: "Resposta imediata, em todo canal, o dia inteiro.",
  },
  {
    icon: Users,
    text: "IA cuida da repetição. Gente cuida da decisão.",
  },
  {
    icon: ShieldCheck,
    text: "Sem promessa vazia — só o que o agente realmente faz.",
  },
];

const headerVariants: Variants = {
  hidden: { opacity: 0, y: 12 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
};

const listVariants: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.12,
    },
  },
};

const rowVariants: Variants = {
  hidden: { opacity: 0, y: 12 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
};

export function Prova() {
  const { prefersReducedMotion, motionKey } = usePrefersReducedMotion();

  return (
    <section
      id="resultados"
      className="scroll-mt-24 bg-gradient-to-b from-ink/80 to-ink-deep/90 py-24 sm:py-32"
    >
      <div className="mx-auto max-w-6xl px-6">
        <motion.div
          key={`header-${motionKey}`}
          initial={prefersReducedMotion ? false : "hidden"}
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={headerVariants}
          className="max-w-2xl"
        >
          <span className="inline-flex items-center rounded-full border border-white/10 bg-white/5 px-4 py-1.5 font-mono text-xs uppercase tracking-widest text-amber backdrop-blur-sm">
            05 — O QUE ESPERAR
          </span>

          <h2 className="mt-6 font-display text-3xl font-semibold tracking-tight text-zinc-50 sm:text-4xl">
            Resposta rápida. Decisão importante, sempre com alguém do seu
            time.
          </h2>

          <p className="mt-4 max-w-2xl font-body text-base text-zinc-400 sm:text-lg">
            Assim que o cliente manda mensagem, o agente de IA já responde —
            sem fila, sem &ldquo;aguarde um momento&rdquo;. Ele qualifica a
            conversa, tira dúvida e agenda o que for possível. Quando o
            assunto pede julgamento humano, alguém do seu time assume dali.
          </p>
        </motion.div>

        <motion.ul
          key={`list-${motionKey}`}
          initial={prefersReducedMotion ? false : "hidden"}
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={listVariants}
          className="mt-16 grid grid-cols-1 gap-6 sm:grid-cols-3"
        >
          {trustSignals.map((signal) => (
            <motion.li
              key={signal.text}
              variants={rowVariants}
              className="flex flex-col items-start gap-4 rounded-2xl border border-glow/10 bg-ink-deep/60 px-6 py-7 backdrop-blur-sm"
            >
              <div
                aria-hidden="true"
                className="flex size-11 shrink-0 items-center justify-center rounded-lg border border-signal/20 bg-signal/10"
              >
                <signal.icon className="size-5 text-signal" aria-hidden />
              </div>
              <p className="font-body text-base text-zinc-300">
                {signal.text}
              </p>
            </motion.li>
          ))}
        </motion.ul>
      </div>
    </section>
  );
}
