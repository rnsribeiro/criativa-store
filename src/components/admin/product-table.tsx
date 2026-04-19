import Link from "next/link";

import { deleteProductAction } from "@/app/actions/admin";
import type { DashboardProduct } from "@/lib/types";
import { formatCurrency, formatDate } from "@/lib/utils";

type ProductTableProps = {
  products: DashboardProduct[];
};

export function ProductTable({ products }: ProductTableProps) {
  return (
    <section className="rounded-[2rem] border border-[var(--border)] bg-black/35 p-6 shadow-[0_24px_70px_rgba(0,0,0,0.22)]">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-xs uppercase tracking-[0.4em] text-[var(--muted)]">
            Estoque e catálogo
          </p>
          <h2 className="mt-2 text-2xl font-semibold text-[var(--foreground)]">
            Produtos cadastrados
          </h2>
        </div>

        <p className="text-sm text-[var(--muted)]">
          Edite produtos, acompanhe estoque baixo e remova itens antigos.
        </p>
      </div>

      <div className="mt-6 hidden overflow-hidden rounded-[1.5rem] border border-[var(--border)] lg:block">
        <table className="min-w-full divide-y divide-[var(--border)] text-left text-sm">
          <thead className="bg-white/6 text-[var(--muted)]">
            <tr>
              <th className="px-5 py-4 font-medium">Produto</th>
              <th className="px-5 py-4 font-medium">Categoria</th>
              <th className="px-5 py-4 font-medium">Preço</th>
              <th className="px-5 py-4 font-medium">Estoque</th>
              <th className="px-5 py-4 font-medium">Status</th>
              <th className="px-5 py-4 font-medium">Atualizado</th>
              <th className="px-5 py-4 font-medium text-right">Ações</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[var(--border)]">
            {products.map((product) => {
              const isLowStock = product.stock <= 5;

              return (
                <tr key={product.id} className="bg-black/20">
                  <td className="px-5 py-4">
                    <p className="font-semibold text-[var(--foreground)]">
                      {product.name}
                    </p>
                    <p className="mt-1 text-xs text-[var(--muted)]">
                      {product.sku ?? "SKU não informado"}
                    </p>
                  </td>
                  <td className="px-5 py-4 text-[var(--muted)]">
                    {product.category.name}
                  </td>
                  <td className="px-5 py-4 text-[var(--foreground)]">
                    {formatCurrency(product.price)}
                  </td>
                  <td className="px-5 py-4">
                    <span
                      className={`rounded-full px-3 py-1 text-xs font-semibold ${
                        isLowStock
                          ? "bg-amber-500/20 text-amber-200"
                          : "bg-emerald-500/15 text-emerald-200"
                      }`}
                    >
                      {product.stock} unidades
                    </span>
                  </td>
                  <td className="px-5 py-4">
                    <div className="flex flex-wrap gap-2">
                      {product.active ? (
                        <span className="rounded-full bg-emerald-500/15 px-3 py-1 text-xs font-semibold text-emerald-200">
                          Na vitrine
                        </span>
                      ) : (
                        <span className="rounded-full bg-zinc-500/20 px-3 py-1 text-xs font-semibold text-zinc-300">
                          Oculto
                        </span>
                      )}

                      {product.featured ? (
                        <span className="rounded-full bg-[var(--accent)]/15 px-3 py-1 text-xs font-semibold text-[var(--accent)]">
                          Destaque
                        </span>
                      ) : null}
                    </div>
                  </td>
                  <td className="px-5 py-4 text-[var(--muted)]">
                    {formatDate(product.updatedAt)}
                  </td>
                  <td className="px-5 py-4">
                    <div className="flex justify-end gap-3">
                      <Link
                        href={`/admin/produtos/${product.id}`}
                        className="rounded-full border border-[var(--border)] px-4 py-2 text-xs font-semibold text-[var(--foreground)] transition hover:border-[var(--accent)] hover:text-[var(--accent)]"
                      >
                        Editar
                      </Link>

                      <form action={deleteProductAction.bind(null, product.id)}>
                        <button
                          type="submit"
                          className="rounded-full border border-red-500/40 px-4 py-2 text-xs font-semibold text-red-200 transition hover:bg-red-500/10"
                        >
                          Remover
                        </button>
                      </form>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      <div className="mt-6 grid gap-4 lg:hidden">
        {products.map((product) => {
          const isLowStock = product.stock <= 5;

          return (
            <article
              key={product.id}
              className="rounded-[1.5rem] border border-[var(--border)] bg-white/5 p-5"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h3 className="text-lg font-semibold text-[var(--foreground)]">
                    {product.name}
                  </h3>
                  <p className="mt-1 text-sm text-[var(--muted)]">
                    {product.category.name}
                  </p>
                </div>
                <span className="rounded-full bg-[var(--accent)]/15 px-3 py-1 text-xs font-semibold text-[var(--accent)]">
                  {formatCurrency(product.price)}
                </span>
              </div>

              <div className="mt-4 flex flex-wrap gap-2 text-xs">
                <span
                  className={`rounded-full px-3 py-1 font-semibold ${
                    isLowStock
                      ? "bg-amber-500/20 text-amber-200"
                      : "bg-emerald-500/15 text-emerald-200"
                  }`}
                >
                  {product.stock} unidades
                </span>

                <span className="rounded-full bg-white/8 px-3 py-1 font-semibold text-[var(--muted)]">
                  {product.active ? "Na vitrine" : "Oculto"}
                </span>

                {product.featured ? (
                  <span className="rounded-full bg-[var(--accent)]/15 px-3 py-1 font-semibold text-[var(--accent)]">
                    Destaque
                  </span>
                ) : null}
              </div>

              <div className="mt-5 flex flex-wrap gap-3">
                <Link
                  href={`/admin/produtos/${product.id}`}
                  className="rounded-full border border-[var(--border)] px-4 py-2 text-sm font-semibold text-[var(--foreground)]"
                >
                  Editar
                </Link>

                <form action={deleteProductAction.bind(null, product.id)}>
                  <button
                    type="submit"
                    className="rounded-full border border-red-500/40 px-4 py-2 text-sm font-semibold text-red-200"
                  >
                    Remover
                  </button>
                </form>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
