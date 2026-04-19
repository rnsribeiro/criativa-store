import Image from "next/image";
import Link from "next/link";

import { formatWhatsAppPhone } from "@/lib/utils";

export function SiteHeader() {
  const storeName = process.env.NEXT_PUBLIC_STORE_NAME ?? "Criativa Store";
  const whatsappPhone = formatWhatsAppPhone(
    process.env.NEXT_PUBLIC_WHATSAPP_PHONE ?? "",
  );
  const whatsappHref = whatsappPhone
    ? `https://wa.me/${whatsappPhone}`
    : "#catalogo";

  return (
    <header className="sticky top-0 z-30 border-b border-[var(--border)] bg-black/55 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-3">
          <Image
            src="/logo-mark.svg"
            alt="Monograma da Criativa Store"
            width={48}
            height={48}
            className="h-12 w-12 rounded-full border border-[var(--border)] bg-black/50 p-2"
          />
          <div>
            <p className="text-xs uppercase tracking-[0.45em] text-[var(--muted)]">
              Moda feminina
            </p>
            <p className="font-script text-3xl leading-none text-[var(--foreground)]">
              {storeName}
            </p>
          </div>
        </Link>

        <nav className="hidden items-center gap-6 text-sm text-[var(--muted)] md:flex">
          <a href="#catalogo" className="hover:text-[var(--accent)]">
            Catálogo
          </a>
          <a href="#como-funciona" className="hover:text-[var(--accent)]">
            Como funciona
          </a>
          <Link href="/admin/login" className="hover:text-[var(--accent)]">
            Painel admin
          </Link>
        </nav>

        <a
          href={whatsappHref}
          target="_blank"
          rel="noreferrer"
          className="rounded-full bg-[var(--accent)] px-4 py-2 text-sm font-semibold text-black shadow-[0_12px_30px_rgba(201,168,118,0.22)] hover:bg-[var(--accent-strong)]"
        >
          Falar no WhatsApp
        </a>
      </div>
    </header>
  );
}
