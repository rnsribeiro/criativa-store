import Link from "next/link";

import { formatWhatsAppPhone } from "@/lib/utils";

export function SiteFooter() {
  const currentYear = new Date().getFullYear();
  const whatsappPhone = formatWhatsAppPhone(
    process.env.NEXT_PUBLIC_WHATSAPP_PHONE ?? "",
  );
  const whatsappHref = whatsappPhone
    ? `https://wa.me/${whatsappPhone}`
    : "#catalogo";

  return (
    <footer className="border-t border-[var(--border)] bg-black/35">
      <div className="mx-auto flex max-w-7xl flex-col gap-4 px-4 py-8 text-sm text-[var(--muted)] sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-8">
        <div>
          <p className="font-script text-3xl text-[var(--foreground)]">
            Criativa Store
          </p>
          <p className="mt-1">
            Catálogo responsivo com pedido direto pelo WhatsApp.
          </p>
        </div>

        <div className="flex flex-wrap gap-4">
          <a href={whatsappHref} target="_blank" rel="noreferrer">
            WhatsApp
          </a>
          <a href="#catalogo">Catálogo</a>
          <Link href="/admin/login">Painel admin</Link>
        </div>

        <p>© {currentYear} Criativa Store.</p>
      </div>
    </footer>
  );
}
