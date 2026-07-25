import Image from "next/image";

const footerLinks = [
  { href: "#servicos", label: "Serviços" },
  { href: "#como-funciona", label: "Como funciona" },
  { href: "#faq", label: "Dúvidas" },
];

export function SiteFooter() {
  return (
    <footer className="border-t border-signal/10 bg-ink px-6 py-8">
      <div className="mx-auto flex max-w-5xl flex-col items-center gap-5 text-center sm:flex-row sm:justify-between sm:gap-4 sm:text-left">
        <div className="flex items-center gap-2.5">
          <Image src="/symbol.svg" alt="" width={20} height={20} aria-hidden />
          <span className="font-display text-sm font-medium tracking-tight text-zinc-300">
            Hunter.AI
          </span>
        </div>

        <nav aria-label="Rodapé" className="flex items-center gap-8">
          {footerLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="inline-block rounded-sm px-1 py-2 font-body text-sm text-zinc-400 transition-colors hover:text-zinc-50 focus-visible:text-zinc-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-signal focus-visible:ring-offset-2 focus-visible:ring-offset-ink"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <p className="font-body text-xs tracking-wide text-zinc-400">
          © 2026 Hunter.AI. Todos os direitos reservados.
        </p>
      </div>
    </footer>
  );
}
