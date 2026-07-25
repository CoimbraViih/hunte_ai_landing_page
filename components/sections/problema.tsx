"use client";

import { motion, type Variants } from "framer-motion";
import { usePrefersReducedMotion } from "@/hooks/use-prefers-reduced-motion";

type LedeFragment = {
  text: string;
  offset: { x: number; y: number; rotate: number };
};

// The lede's three channel-clauses each fly in from a different scattered
// offset and settle into place — a quiet visual echo of the scroll-scene's
// "fracture/scatter" particle state for this section (see
// components/visuals/scroll-scene.tsx SCENE_STATES["problema"]), without any
// stage direction living in the copy itself.
const ledeFragments: LedeFragment[] = [
  { text: "WhatsApp lotado, ", offset: { x: -28, y: -14, rotate: -3 } },
  { text: "Instagram esquecido, ", offset: { x: 24, y: 16, rotate: 2.5 } },
  { text: "site mudo", offset: { x: -16, y: 20, rotate: -2 } },
];

const closingLine =
  " — enquanto isso, o cliente já está falando com outro negócio.";

const headerVariants: Variants = {
  hidden: { opacity: 0, y: 16 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

const ledeContainerVariants: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.14,
      delayChildren: 0.25,
    },
  },
};

function fragmentVariants(offset: LedeFragment["offset"]): Variants {
  return {
    hidden: { opacity: 0, x: offset.x, y: offset.y, rotate: offset.rotate },
    visible: {
      opacity: 1,
      x: 0,
      y: 0,
      rotate: 0,
      transition: { duration: 0.55, ease: "easeOut" },
    },
  };
}

const closingVariants: Variants = {
  hidden: { opacity: 0, y: 10 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
};

export function Problema() {
  const { prefersReducedMotion, motionKey } = usePrefersReducedMotion();

  return (
    <section id="problema" className="scroll-mt-24 py-24 sm:py-32">
      <div className="mx-auto max-w-4xl px-6">
        <motion.span
          key={`badge-${motionKey}`}
          initial={prefersReducedMotion ? false : "hidden"}
          whileInView="visible"
          viewport={{ once: true, amount: 0.5 }}
          variants={headerVariants}
          className="inline-flex items-center rounded-full border border-white/10 bg-white/5 px-4 py-1.5 font-mono text-xs uppercase tracking-widest text-amber backdrop-blur-sm"
        >
          02 — O PROBLEMA
        </motion.span>

        <motion.h2
          key={`heading-${motionKey}`}
          initial={prefersReducedMotion ? false : "hidden"}
          whileInView="visible"
          viewport={{ once: true, amount: 0.5 }}
          variants={headerVariants}
          className="mt-6 max-w-3xl font-display text-4xl font-semibold tracking-tight text-zinc-50 sm:text-5xl lg:text-6xl"
        >
          Todo canal sem resposta é um pedaço da sua venda se perdendo.
        </motion.h2>

        <motion.p
          key={`lede-${motionKey}`}
          initial={prefersReducedMotion ? false : "hidden"}
          whileInView="visible"
          viewport={{ once: true, amount: 0.5 }}
          variants={ledeContainerVariants}
          className="mt-8 max-w-2xl font-body text-lg text-zinc-400 sm:text-xl"
        >
          {ledeFragments.map((fragment) => (
            <motion.span
              key={fragment.text}
              variants={fragmentVariants(fragment.offset)}
              className="inline-block"
            >
              {fragment.text}
            </motion.span>
          ))}
          <motion.span
            variants={closingVariants}
            className="inline-block text-zinc-300"
          >
            {closingLine}
          </motion.span>
        </motion.p>
      </div>
    </section>
  );
}
