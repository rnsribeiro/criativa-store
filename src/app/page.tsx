import Image from "next/image";
import { Check, MessageCircleMore, ShieldCheck, Sparkles } from "lucide-react";

import { CatalogBrowser } from "@/components/storefront/catalog-browser";
import { SiteFooter } from "@/components/storefront/site-footer";
import { SiteHeader } from "@/components/storefront/site-header";
import { getStorefrontData } from "@/lib/catalog";

export const dynamic = "force-dynamic";

const storeHighlights = [
  "Catálogo organizado por categorias",
  "Carrinho com fechamento pelo WhatsApp",
  "Controle de estoque pelo painel admin",
];

const shoppingSteps = [
  {
    title: "Escolha suas peças",
    description:
      "Filtre por categoria, selecione os tamanhos e adicione os produtos ao carrinho.",
  },
  {
    title: "Monte o pedido",
    description:
      "Revise quantidades, informe seu nome e acrescente observações antes de finalizar.",
  },
  {
    title: "Abra o WhatsApp",
    description:
      "O site gera a mensagem pronta para você concluir o atendimento direto com a loja.",
  },
];

export default async function Home() {
  const { categories, products, meta } = await getStorefrontData();

  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader />

      <main className="flex-1">
        <section className="mx-auto grid max-w-7xl gap-10 px-4 py-10 sm:px-6 lg:grid-cols-[1.15fr_0.85fr] lg:px-8 lg:py-16">
          <div className="space-y-8">
            <div className="space-y-5">
              <div className="ornament-line max-w-max text-[var(--accent)]">
                <span className="text-xs uppercase tracking-[0.45em] text-[var(--muted)]">
                  Colecao Criativa Store
                </span>
              </div>

              <h1 className="max-w-4xl text-5xl font-semibold leading-[0.95] text-[var(--foreground)] sm:text-6xl xl:text-7xl">
                Moda feminina com visual elegante, catálogo rápido e pedido
                direto no WhatsApp.
              </h1>

              <p className="max-w-2xl text-lg leading-8 text-[var(--muted)] sm:text-xl">
                A Criativa Store nasce com uma experiência pensada para celular,
                mas com presença forte também no desktop: vitrine refinada,
                administração simples e atendimento humano na etapa final.
              </p>
            </div>

            <div className="flex flex-wrap gap-3">
              <a
                href="#catalogo"
                className="rounded-full bg-[var(--accent)] px-6 py-3 text-sm font-semibold text-black shadow-[0_14px_35px_rgba(201,168,118,0.22)] hover:bg-[var(--accent-strong)]"
              >
                Ver catálogo
              </a>
              <a
                href="/admin/login"
                className="rounded-full border border-[var(--border)] px-6 py-3 text-sm font-semibold text-[var(--foreground)] hover:border-[var(--accent)] hover:text-[var(--accent)]"
              >
                Acessar painel admin
              </a>
            </div>

            <div className="grid gap-4 sm:grid-cols-3">
              <article className="rounded-[1.75rem] border border-[var(--border)] bg-white/5 p-5">
                <p className="text-xs uppercase tracking-[0.35em] text-[var(--muted)]">
                  Categorias
                </p>
                <p className="mt-3 text-4xl font-semibold text-[var(--foreground)]">
                  {categories.length}
                </p>
              </article>
              <article className="rounded-[1.75rem] border border-[var(--border)] bg-white/5 p-5">
                <p className="text-xs uppercase tracking-[0.35em] text-[var(--muted)]">
                  Destaques
                </p>
                <p className="mt-3 text-4xl font-semibold text-[var(--foreground)]">
                  {meta.featuredCount}
                </p>
              </article>
              <article className="rounded-[1.75rem] border border-[var(--border)] bg-white/5 p-5">
                <p className="text-xs uppercase tracking-[0.35em] text-[var(--muted)]">
                  Itens em estoque
                </p>
                <p className="mt-3 text-4xl font-semibold text-[var(--foreground)]">
                  {meta.totalUnits}
                </p>
              </article>
            </div>
          </div>

          <aside className="relative overflow-hidden rounded-[2.5rem] border border-[var(--border)] bg-[linear-gradient(180deg,rgba(201,168,118,0.22),rgba(8,8,8,0.92))] p-8 shadow-[0_30px_120px_rgba(0,0,0,0.35)]">
            <div className="absolute right-6 top-6 rounded-full border border-[var(--border)] bg-black/30 px-4 py-1 text-xs uppercase tracking-[0.35em] text-[var(--muted)]">
              Inspirado no logo da loja
            </div>

            <div className="flex h-full flex-col justify-between gap-8">
              <div className="space-y-6 pt-8">
                <div className="mx-auto flex size-28 items-center justify-center rounded-full border border-[var(--border)] bg-black/35 shadow-[0_20px_60px_rgba(0,0,0,0.25)]">
                  <Image
                    src="/logo-mark.svg"
                    alt="Monograma da Criativa Store"
                    width={80}
                    height={80}
                    className="size-20"
                  />
                </div>

                <div className="text-center">
                  <p className="font-script text-6xl text-[var(--foreground)]">
                    Criativa Store
                  </p>
                  <p className="mt-3 text-sm uppercase tracking-[0.55em] text-[var(--muted)]">
                    Estilo, elegância e atendimento próximo
                  </p>
                </div>
              </div>

              <div className="space-y-4 rounded-[2rem] border border-[var(--border)] bg-black/35 p-6">
                {storeHighlights.map((highlight) => (
                  <div key={highlight} className="flex items-start gap-3">
                    <Check className="mt-0.5 size-4 text-[var(--accent)]" />
                    <p className="text-[var(--foreground)]">{highlight}</p>
                  </div>
                ))}
              </div>
            </div>
          </aside>
        </section>

        <section className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
          <div className="grid gap-4 md:grid-cols-3">
            <article className="rounded-[1.75rem] border border-[var(--border)] bg-black/30 p-5">
              <Sparkles className="size-5 text-[var(--accent)]" />
              <h2 className="mt-4 text-2xl font-semibold text-[var(--foreground)]">
                Visual marcante
              </h2>
              <p className="mt-2 leading-7 text-[var(--muted)]">
                Paleta escura, detalhes sofisticados e tipografia inspirada na
                identidade da loja.
              </p>
            </article>

            <article className="rounded-[1.75rem] border border-[var(--border)] bg-black/30 p-5">
              <ShieldCheck className="size-5 text-[var(--accent)]" />
              <h2 className="mt-4 text-2xl font-semibold text-[var(--foreground)]">
                Administração simples
              </h2>
              <p className="mt-2 leading-7 text-[var(--muted)]">
                Cadastre produtos, organize preços e acompanhe estoque em um
                painel direto e objetivo.
              </p>
            </article>

            <article className="rounded-[1.75rem] border border-[var(--border)] bg-black/30 p-5">
              <MessageCircleMore className="size-5 text-[var(--accent)]" />
              <h2 className="mt-4 text-2xl font-semibold text-[var(--foreground)]">
                Fechamento humano
              </h2>
              <p className="mt-2 leading-7 text-[var(--muted)]">
                O cliente monta o pedido online e finaliza a conversa com a loja
                pelo WhatsApp.
              </p>
            </article>
          </div>
        </section>

        <section
          id="catalogo"
          className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8"
        >
          <CatalogBrowser categories={categories} products={products} />
        </section>

        <section
          id="como-funciona"
          className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 lg:py-16"
        >
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-xs uppercase tracking-[0.45em] text-[var(--muted)]">
              Fluxo de compra
            </p>
            <h2 className="mt-4 text-5xl font-semibold text-[var(--foreground)]">
              Uma jornada leve para a cliente e prática para a loja
            </h2>
          </div>

          <div className="mt-10 grid gap-5 lg:grid-cols-3">
            {shoppingSteps.map((step, index) => (
              <article
                key={step.title}
                className="rounded-[2rem] border border-[var(--border)] bg-black/30 p-6"
              >
                <span className="inline-flex size-12 items-center justify-center rounded-full border border-[var(--border)] text-lg font-semibold text-[var(--accent)]">
                  0{index + 1}
                </span>
                <h3 className="mt-5 text-2xl font-semibold text-[var(--foreground)]">
                  {step.title}
                </h3>
                <p className="mt-3 leading-7 text-[var(--muted)]">
                  {step.description}
                </p>
              </article>
            ))}
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
