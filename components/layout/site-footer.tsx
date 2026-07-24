import Image from "next/image";

export function SiteFooter() {
  return (
    <footer className="border-t border-signal/10 bg-ink px-6 py-6">
      <div className="mx-auto flex max-w-5xl flex-col items-center gap-4 text-center sm:flex-row sm:justify-between sm:gap-3 sm:text-left">
        <div className="flex items-center gap-2">
          <Image src="/symbol.svg" alt="" width={20} height={20} aria-hidden />
          <span className="font-display text-sm font-medium text-zinc-300">
            Hunter.AI
          </span>
        </div>

        <nav className="flex items-center gap-6">
          <a
            href="#servicos"
            className="rounded-sm font-body text-sm text-zinc-400 transition-colors hover:text-zinc-50 focus-visible:text-zinc-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-signal focus-visible:ring-offset-2 focus-visible:ring-offset-ink"
          >
            Serviços
          </a>
          <a
            href="#como-funciona"
            className="rounded-sm font-body text-sm text-zinc-400 transition-colors hover:text-zinc-50 focus-visible:text-zinc-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-signal focus-visible:ring-offset-2 focus-visible:ring-offset-ink"
          >
            Como funciona
          </a>
        </nav>

        <p className="font-body text-xs text-zinc-400">
          © 2026 Hunter.AI. Todos os direitos reservados.
        </p>
      </div>
    </footer>
  );
}
