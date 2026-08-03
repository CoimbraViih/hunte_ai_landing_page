"use client";

import { motion, type Variants } from "framer-motion";
import Image from "next/image";
import { Globe, MessageCircle, RefreshCw, type LucideIcon } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader } from "@/components/ui/card";
import { usePrefersReducedMotion } from "@/hooks/use-prefers-reduced-motion";
import servicesPanel from "@/public/images/services-panel.webp";

const serviceSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": "https://hunterai.com.br/#organization",
      name: "Hunter.AI",
      url: "https://hunterai.com.br",
      description:
        "Agentes de IA humanizados, criação de sites e redesign de sites para pequenos e médios negócios no Brasil.",
    },
    {
      "@type": "Service",
      name: "Agentes de IA para atendimento",
      description:
        "Um agente humanizado atende seus clientes pelo WhatsApp, Instagram ou site, qualifica cada conversa e já marca o horário na sua agenda — 24 horas por dia.",
      provider: { "@id": "https://hunterai.com.br/#organization" },
      areaServed: {
        "@type": "Country",
        name: "Brazil",
      },
      serviceType: "Atendimento ao cliente com agente de IA humanizado",
    },
    {
      "@type": "Service",
      name: "Criação de site",
      description:
        "Sua empresa ainda não tem site? A gente cria uma presença digital profissional que passa credibilidade e traz o cliente até você.",
      provider: { "@id": "https://hunterai.com.br/#organization" },
      areaServed: {
        "@type": "Country",
        name: "Brazil",
      },
      serviceType: "Criação de site institucional",
    },
    {
      "@type": "Service",
      name: "Redesign de site",
      description:
        "Site que já existe, mas não converte? A gente reconstrói com foco em deixar o visitante virar cliente.",
      provider: { "@id": "https://hunterai.com.br/#organization" },
      areaServed: {
        "@type": "Country",
        name: "Brazil",
      },
      serviceType: "Redesign e otimização de site existente",
    },
  ],
};

type Service = {
  icon: LucideIcon;
  index: string;
  title: string;
  body: string;
};

const services: Service[] = [
  {
    icon: MessageCircle,
    index: "01",
    title: "Agentes de IA para atendimento",
    body: "Um agente humanizado atende seus clientes pelo WhatsApp, Instagram ou site, qualifica cada conversa e já marca o horário na sua agenda — 24 horas por dia.",
  },
  {
    icon: Globe,
    index: "02",
    title: "Criação de site",
    body: "Sua empresa ainda não tem site? A gente cria uma presença digital profissional que passa credibilidade e traz o cliente até você.",
  },
  {
    icon: RefreshCw,
    index: "03",
    title: "Redesign de site",
    body: "Site que já existe, mas não converte? A gente reconstrói com foco em deixar o visitante virar cliente.",
  },
];

const headerVariants: Variants = {
  hidden: { opacity: 0, y: 12 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
};

const gridVariants: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.12,
    },
  },
};

const cardVariants: Variants = {
  hidden: { opacity: 0, y: 12 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
};

export function Services() {
  const { prefersReducedMotion, motionKey } = usePrefersReducedMotion();

  return (
    <section
      id="servicos"
      className="relative scroll-mt-24 overflow-hidden bg-gradient-to-b from-ink/75 to-ink-deep/85 py-24 sm:py-32"
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
      />

      {/*
        Decorative only — alt="" + aria-hidden directly on the element
        (not relying solely on an ancestor's aria-hidden). Content intent,
        preserved here rather than exposed as alt text: painel holográfico
        abstrato em verde-sinal sobre fundo escuro, remetendo à mira da
        marca Hunter.AI.
      */}
      <Image
        src={servicesPanel}
        alt=""
        aria-hidden="true"
        fill
        sizes="100vw"
        priority={false}
        fetchPriority="low"
        className="object-cover opacity-10 mix-blend-screen"
      />

      <div className="relative mx-auto max-w-6xl px-6">
        <motion.div
          key={`header-${motionKey}`}
          initial={prefersReducedMotion ? false : "hidden"}
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={headerVariants}
          className="max-w-2xl"
        >
          <span className="inline-flex items-center rounded-full border border-white/10 bg-white/5 px-4 py-1.5 font-mono text-xs uppercase tracking-widest text-amber backdrop-blur-sm">
            03 — O QUE FAZEMOS
          </span>

          <h2 className="mt-6 font-display text-3xl font-semibold tracking-tight text-zinc-50 sm:text-4xl">
            Três formas de parar de perder venda por atendimento e presença
            digital fracos
          </h2>

          <p className="mt-4 font-body text-base text-zinc-400 sm:text-lg">
            A Hunter.AI cuida da parte técnica. Você recebe o resultado
            pronto — sem precisar entender de IA ou de código.
          </p>
        </motion.div>

        <motion.div
          key={`grid-${motionKey}`}
          initial={prefersReducedMotion ? false : "hidden"}
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={gridVariants}
          className="mt-16 grid grid-cols-1 gap-6 sm:grid-cols-3"
        >
          {services.map((service) => (
            <motion.div key={service.index} variants={cardVariants}>
              <Card className="group h-full border border-glow/10 bg-ink-deep/60 text-zinc-50 ring-0 backdrop-blur-sm transition duration-300 hover:-translate-y-1 hover:border-glow/40 hover:shadow-[0_0_40px_-12px_var(--color-glow)] [--card-spacing:--spacing(6)]">
                <CardHeader className="flex flex-col items-start gap-4">
                  <div className="flex size-11 shrink-0 items-center justify-center rounded-lg border border-signal/20 bg-signal/10 transition-colors duration-300 group-hover:border-signal/40 group-hover:bg-signal/15">
                    <service.icon className="size-5 text-signal" aria-hidden />
                  </div>
                  <span className="font-mono text-xs tracking-widest text-zinc-400">
                    {service.index}
                  </span>
                </CardHeader>

                <CardContent className="flex flex-col gap-2">
                  <h3 className="font-display text-lg font-semibold leading-snug text-zinc-50">
                    {service.title}
                  </h3>
                  <CardDescription className="font-body text-sm text-zinc-400">
                    {service.body}
                  </CardDescription>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
