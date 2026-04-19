import Link from "next/link";
import { notFound } from "next/navigation";

import { AdminShell } from "@/components/admin/admin-shell";
import { ProductForm } from "@/components/admin/product-form";
import { requireAdminSession } from "@/lib/auth";
import { getAllCategories, getProductForEdit } from "@/lib/catalog";

export const dynamic = "force-dynamic";

const statusMessages: Record<string, string> = {
  "erro-validacao":
    "Não foi possível salvar. Revise os campos e tente novamente.",
  "erro-upload":
    "Não foi possível salvar a imagem. Use JPG, PNG ou WEBP com até 5 MB.",
};

export default async function AdminEditProductPage(
  props: {
    params: Promise<{ id: string }>;
    searchParams: Promise<{ status?: string }>;
  },
) {
  const session = await requireAdminSession();
  const params = await props.params;
  const searchParams = await props.searchParams;

  const [product, categories] = await Promise.all([
    getProductForEdit(params.id),
    getAllCategories(),
  ]);

  if (!product) {
    notFound();
  }

  const bannerMessage = searchParams.status
    ? statusMessages[searchParams.status]
    : null;

  return (
    <AdminShell
      username={session.username}
      title="Editar produto"
      description="Atualize informações, preços, tamanhos e disponibilidade sem sair do painel."
    >
      <div className="flex flex-wrap items-center gap-3">
        <Link
          href="/admin"
          className="rounded-full border border-[var(--border)] px-4 py-2 text-sm font-semibold text-[var(--foreground)] hover:border-[var(--accent)] hover:text-[var(--accent)]"
        >
          Voltar ao painel
        </Link>
      </div>

      {bannerMessage ? (
        <div className="rounded-[1.5rem] border border-[var(--border)] bg-white/5 px-5 py-4 text-sm text-[var(--foreground)]">
          {bannerMessage}
        </div>
      ) : null}

      <section className="grid gap-6 xl:grid-cols-[1.15fr_0.85fr]">
        <ProductForm categories={categories} product={product} />

        <aside className="rounded-[2rem] border border-[var(--border)] bg-black/35 p-6 shadow-[0_24px_70px_rgba(0,0,0,0.22)]">
          <p className="text-xs uppercase tracking-[0.4em] text-[var(--muted)]">
            Resumo rápido
          </p>
          <h2 className="mt-3 text-3xl font-semibold text-[var(--foreground)]">
            {product.name}
          </h2>
          <p className="mt-3 leading-7 text-[var(--muted)]">
            {product.description}
          </p>

          <div className="mt-6 grid gap-3 text-sm text-[var(--muted)]">
            <div className="rounded-[1.5rem] border border-[var(--border)] bg-white/5 p-4">
              <span className="text-xs uppercase tracking-[0.35em]">
                Categoria
              </span>
              <p className="mt-2 text-lg text-[var(--foreground)]">
                {product.category.name}
              </p>
            </div>

            <div className="rounded-[1.5rem] border border-[var(--border)] bg-white/5 p-4">
              <span className="text-xs uppercase tracking-[0.35em]">SKU</span>
              <p className="mt-2 text-lg text-[var(--foreground)]">
                {product.sku ?? "Não informado"}
              </p>
            </div>

            <div className="rounded-[1.5rem] border border-[var(--border)] bg-white/5 p-4">
              <span className="text-xs uppercase tracking-[0.35em]">
                Tamanhos cadastrados
              </span>
              <p className="mt-2 text-lg text-[var(--foreground)]">
                {product.sizes.length > 0
                  ? product.sizes.join(", ")
                  : "Sem tamanhos informados"}
              </p>
            </div>
          </div>
        </aside>
      </section>
    </AdminShell>
  );
}
