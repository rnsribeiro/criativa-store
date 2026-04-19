import Link from "next/link";

import { AdminShell } from "@/components/admin/admin-shell";
import { ProductForm } from "@/components/admin/product-form";
import { ProductTable } from "@/components/admin/product-table";
import { StatsGrid } from "@/components/admin/stats-grid";
import { requireAdminSession } from "@/lib/auth";
import { getAdminDashboardData } from "@/lib/catalog";
import { formatCurrency, formatDate } from "@/lib/utils";

export const dynamic = "force-dynamic";

const statusMessages: Record<string, string> = {
  "produto-criado": "Produto cadastrado com sucesso.",
  "produto-atualizado": "Produto atualizado com sucesso.",
  "produto-removido": "Produto removido do catálogo.",
  "produto-desativado":
    "O produto já tinha pedidos vinculados, então foi apenas ocultado da vitrine.",
  "erro-validacao":
    "Não foi possível salvar. Revise os campos obrigatórios do formulário.",
  "erro-upload":
    "Não foi possível salvar a imagem. Use JPG, PNG ou WEBP com até 5 MB.",
};

export default async function AdminPage(
  props: {
    searchParams: Promise<{ status?: string }>;
  },
) {
  const session = await requireAdminSession();
  const data = await getAdminDashboardData();
  const searchParams = await props.searchParams;
  const bannerMessage = searchParams.status
    ? statusMessages[searchParams.status]
    : null;

  return (
    <AdminShell
      username={session.username}
      title="Controle de estoque e catálogo"
      description="Cadastre novas peças, acompanhe produtos em destaque e revise os últimos pedidos que chegaram pelo WhatsApp."
    >
      {bannerMessage ? (
        <div className="rounded-[1.5rem] border border-[var(--border)] bg-white/5 px-5 py-4 text-sm text-[var(--foreground)]">
          {bannerMessage}
        </div>
      ) : null}

      <StatsGrid summary={data.summary} />

      <section className="grid gap-6 xl:grid-cols-[1.2fr_0.8fr]">
        <ProductForm categories={data.categories} />

        <aside className="rounded-[2rem] border border-[var(--border)] bg-black/35 p-6 shadow-[0_24px_70px_rgba(0,0,0,0.22)]">
          <p className="text-xs uppercase tracking-[0.4em] text-[var(--muted)]">
            Pedidos recentes
          </p>
          <h2 className="mt-3 text-2xl font-semibold text-[var(--foreground)]">
            Últimos atendimentos
          </h2>
          <p className="mt-2 text-sm text-[var(--muted)]">
            Sempre que o cliente fecha pelo site, a mensagem vai para o
            WhatsApp e o resumo também fica salvo aqui.
          </p>

          <div className="mt-6 grid gap-4">
            {data.recentOrders.length > 0 ? (
              data.recentOrders.map((order) => (
                <article
                  key={order.id}
                  className="rounded-[1.5rem] border border-[var(--border)] bg-white/5 p-4"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="text-sm uppercase tracking-[0.25em] text-[var(--muted)]">
                        #{order.id.slice(-6).toUpperCase()}
                      </p>
                      <h3 className="mt-2 text-xl font-semibold text-[var(--foreground)]">
                        {order.customerName}
                      </h3>
                      <p className="mt-1 text-sm text-[var(--muted)]">
                        {formatDate(order.createdAt)}
                      </p>
                    </div>
                    <span className="rounded-full bg-[var(--accent)]/15 px-3 py-1 text-xs font-semibold text-[var(--accent)]">
                      {formatCurrency(order.subtotal)}
                    </span>
                  </div>

                  <div className="mt-4 space-y-2 text-sm text-[var(--muted)]">
                    {order.items.map((item) => (
                      <p key={item.id}>
                        {item.productName}
                        {item.sizeLabel ? ` • ${item.sizeLabel}` : ""} • Qtd:{" "}
                        {item.quantity}
                      </p>
                    ))}
                  </div>
                </article>
              ))
            ) : (
              <div className="rounded-[1.5rem] border border-dashed border-[var(--border)] bg-white/4 p-6 text-sm text-[var(--muted)]">
                Ainda não existem pedidos registrados. Assim que um cliente
                finalizar pelo WhatsApp, o resumo aparecerá aqui.
              </div>
            )}
          </div>

          <div className="mt-6 rounded-[1.5rem] border border-[var(--border)] bg-white/5 p-4 text-sm text-[var(--muted)]">
            <p>
              Precisa editar um produto existente?
              <span className="text-[var(--foreground)]"> Use a lista abaixo.</span>
            </p>
          </div>
        </aside>
      </section>

      <ProductTable products={data.products} />

      <section className="rounded-[2rem] border border-[var(--border)] bg-black/35 p-6 text-sm text-[var(--muted)]">
        <p>
          Dica: mantenha o estoque sempre atualizado para evitar pedidos com
          quantidade indisponível. O carrinho respeita o total cadastrado de
          cada produto na vitrine.
        </p>
        <p className="mt-3">
          Se quiser revisar a experiência pública, abra a
          {" "}
          <Link href="/" className="text-[var(--accent)] underline-offset-4 hover:underline">
            vitrine da loja
          </Link>
          .
        </p>
      </section>
    </AdminShell>
  );
}
