import type { Metadata } from "next";
import { Space_Grotesk, Manrope, JetBrains_Mono } from "next/font/google";
import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://hunterai.com.br"),
  title: "Hunter.AI — Agentes de IA para Atendimento e Sites",
  description:
    "Agentes de IA humanizados atendem seu cliente no WhatsApp, Instagram e site. Criação e redesign de sites para pequenos negócios. Fale no WhatsApp.",
  alternates: {
    canonical: "https://hunterai.com.br",
  },
  openGraph: {
    title: "Hunter.AI — Atendimento com IA Humanizada e Sites que Convertem",
    description:
      "A Hunter.AI cria agentes de IA humanizados que atendem, qualificam e agendam no WhatsApp, Instagram e site — além de criar e redesenhar sites que convertem. Fale agora no WhatsApp.",
    url: "https://hunterai.com.br",
    siteName: "Hunter.AI",
    locale: "pt_BR",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Hunter.AI — Atendimento com IA Humanizada e Sites que Convertem",
    description:
      "A Hunter.AI cria agentes de IA humanizados que atendem, qualificam e agendam no WhatsApp, Instagram e site — além de criar e redesenhar sites que convertem. Fale agora no WhatsApp.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="pt-BR"
      className={`${spaceGrotesk.variable} ${manrope.variable} ${jetbrainsMono.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-ink font-body text-zinc-50">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-md focus:bg-signal focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-ink"
        >
          Pular para o conteúdo
        </a>
        <SiteHeader />
        <main id="main-content" className="flex-1">
          {children}
        </main>
        <SiteFooter />
      </body>
    </html>
  );
}
