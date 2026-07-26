"use client";

import { motion, type Variants } from "framer-motion";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { usePrefersReducedMotion } from "@/hooks/use-prefers-reduced-motion";

// Single source of truth for the FAQ copy — both the visible accordion below
// and the FAQPage JSON-LD block are derived from this array so they cannot
// drift out of sync. Verbatim from
// docs/plans/2026-07-24-total-redesign-content-spec.md §6.
type FaqEntry = {
  question: string;
  answer: string;
};

const faqEntries: FaqEntry[] = [
  {
    question:
      "Qual a diferença entre o agente de IA humanizado da Hunter.AI e um chatbot comum?",
    answer:
      "O agente de IA humanizado da Hunter.AI conversa em português natural, entende o contexto da pergunta e responde no tom da sua marca — sem menu de opções travado ou respostas decoradas. Ele qualifica o cliente, tira dúvidas reais e agenda o próximo passo, em vez de só repetir um roteiro fixo como um chatbot tradicional.",
  },
  {
    question:
      "Preciso entender de tecnologia ou programação para usar o agente de IA?",
    answer:
      "Não. A Hunter.AI configura, testa e coloca o agente de IA no ar por você — você não escreve uma linha de código nem precisa entender como a IA funciona por trás. Seu trabalho é só aprovar o tom de voz e as respostas; a parte técnica é toda nossa.",
  },
  {
    question: "Quanto tempo leva para o agente de IA entrar no ar?",
    answer:
      "O agente de IA entra no ar em poucos dias, não meses. Depois de alinharmos o tom de voz e as informações do seu negócio, ele já pode estar respondendo pelo WhatsApp. O prazo exato depende do escopo do projeto — fale com a gente no WhatsApp para receber uma data para o seu caso.",
  },
  {
    question:
      "O cliente percebe que está falando com uma inteligência artificial?",
    answer:
      "O agente conversa em linguagem natural, no tom da sua marca, então a experiência não parece com um robô decorado. Quando é relevante ou o cliente pergunta diretamente, o agente é transparente sobre estar automatizando o atendimento — sem esconder isso, mas também sem soar artificial ou repetitivo.",
  },
  {
    question:
      "O agente de IA funciona só no WhatsApp ou também no Instagram e no site?",
    answer:
      "Funciona nos três: WhatsApp, Instagram e o seu site. O mesmo agente atende o cliente em qualquer um desses canais, mantendo o mesmo tom de voz e o mesmo histórico de conversa — sem você precisar acompanhar cada canal separadamente ou repetir configuração em cada um.",
  },
  {
    question: "Como funciona o investimento no agente de IA ou no site?",
    answer:
      "O investimento é calculado sob medida para cada projeto, conforme o número de canais, a complexidade do site e as integrações necessárias — não existe um valor fixo publicado. Fale com a gente no WhatsApp, conte o que o seu negócio precisa e receba uma proposta sem compromisso.",
  },
  {
    question: "Preciso trocar de número de WhatsApp para usar o agente de IA?",
    answer:
      "Não. O agente de IA passa a atender pelo número de WhatsApp que sua empresa já usa — você não perde conversas, contatos ou o histórico que já construiu com seus clientes. A configuração acontece em cima do que você já tem, sem trocar de número.",
  },
  {
    question:
      "Já tenho um site — dá para só melhorar em vez de refazer tudo do zero?",
    answer:
      "Sim. Se o seu site já existe mas não converte, a Hunter.AI faz um redesign focado no que não está funcionando, sem jogar fora o que já é seu — domínio, conteúdo, identidade. Você só refaz do zero se, na avaliação, isso for realmente mais rápido e barato do que reformar.",
  },
];

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqEntries.map((entry) => ({
    "@type": "Question",
    name: entry.question,
    acceptedAnswer: {
      "@type": "Answer",
      text: entry.answer,
    },
  })),
};

const headerVariants: Variants = {
  hidden: { opacity: 0, y: 12 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
};

const listVariants: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.12,
    },
  },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 12 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
};

export function Faq() {
  const { prefersReducedMotion, motionKey } = usePrefersReducedMotion();

  return (
    <section
      id="faq"
      className="scroll-mt-24 bg-gradient-to-b from-ink/65 to-ink-deep/80 py-24 sm:py-32"
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      <div className="mx-auto max-w-3xl px-6">
        <motion.div
          key={`header-${motionKey}`}
          initial={prefersReducedMotion ? false : "hidden"}
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={headerVariants}
          className="max-w-2xl"
        >
          <span className="inline-flex items-center rounded-full border border-white/10 bg-white/5 px-4 py-1.5 font-mono text-xs uppercase tracking-widest text-amber backdrop-blur-sm">
            06 — DÚVIDAS
          </span>

          <h2 className="mt-6 font-display text-3xl font-semibold tracking-tight text-zinc-50 sm:text-4xl">
            Perguntas frequentes
          </h2>
        </motion.div>

        <motion.div
          key={`list-${motionKey}`}
          initial={prefersReducedMotion ? false : "hidden"}
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={listVariants}
          className="mt-12"
        >
          <Accordion className="w-full" hiddenUntilFound>
            {faqEntries.map((entry, index) => (
              <motion.div key={entry.question} variants={itemVariants}>
                <AccordionItem
                  value={`item-${index}`}
                  className="border-b border-glow/10"
                >
                  <AccordionTrigger className="py-5 hover:no-underline [&[data-slot=accordion-trigger]]:items-center">
                    <span className="text-left font-display text-base font-semibold text-zinc-50 sm:text-lg">
                      {entry.question}
                    </span>
                  </AccordionTrigger>
                  <AccordionContent className="font-body text-base text-zinc-400">
                    {entry.answer}
                  </AccordionContent>
                </AccordionItem>
              </motion.div>
            ))}
          </Accordion>
        </motion.div>
      </div>
    </section>
  );
}
