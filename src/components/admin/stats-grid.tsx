import type { DashboardSummary } from "@/lib/types";

type StatsGridProps = {
  summary: DashboardSummary;
};

const statsConfig = [
  {
    key: "totalProducts",
    label: "Produtos cadastrados",
  },
  {
    key: "featuredProducts",
    label: "Destaques ativos",
  },
  {
    key: "lowStockProducts",
    label: "Estoque baixo",
  },
  {
    key: "pendingOrders",
    label: "Pedidos recentes",
  },
  {
    key: "inventoryUnits",
    label: "Unidades em estoque",
  },
] satisfies Array<{
  key: keyof DashboardSummary;
  label: string;
}>;

export function StatsGrid({ summary }: StatsGridProps) {
  return (
    <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-5">
      {statsConfig.map((stat) => (
        <article
          key={stat.key}
          className="rounded-[1.75rem] border border-[var(--border)] bg-white/5 p-5 shadow-[0_20px_60px_rgba(0,0,0,0.16)]"
        >
          <p className="text-xs uppercase tracking-[0.35em] text-[var(--muted)]">
            {stat.label}
          </p>
          <p className="mt-4 text-4xl font-semibold text-[var(--foreground)]">
            {summary[stat.key]}
          </p>
        </article>
      ))}
    </section>
  );
}
