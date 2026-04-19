import { redirect } from "next/navigation";

import { LoginForm } from "@/components/admin/login-form";
import { getAdminSession } from "@/lib/auth";

export const dynamic = "force-dynamic";

export default async function AdminLoginPage() {
  const session = await getAdminSession();

  if (session) {
    redirect("/admin");
  }

  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top,#2b2117,transparent_32%),#050505] px-4 py-10 sm:px-6 lg:px-8">
      <div className="mx-auto grid max-w-6xl gap-8 lg:grid-cols-[0.95fr_1.05fr]">
        <section className="flex flex-col justify-between rounded-[2.5rem] border border-[var(--border)] bg-[linear-gradient(180deg,rgba(201,168,118,0.18),rgba(8,8,8,0.92))] p-8 shadow-[0_30px_120px_rgba(0,0,0,0.35)]">
          <div className="space-y-6">
            <div className="ornament-line max-w-max text-[var(--accent)]">
              <span className="text-xs uppercase tracking-[0.45em] text-[var(--muted)]">
                Gestão da loja
              </span>
            </div>

            <h1 className="text-5xl font-semibold leading-[0.95] text-[var(--foreground)]">
              Controle o catálogo, preços e estoque da Criativa Store.
            </h1>

            <p className="max-w-xl text-lg leading-8 text-[var(--muted)]">
              O painel foi preparado para a rotina da loja: cadastro de peças,
              atualização rápida do estoque e acompanhamento dos pedidos
              gerados pelo site.
            </p>
          </div>

          <div className="mt-10 rounded-[2rem] border border-[var(--border)] bg-black/35 p-6">
            <p className="font-script text-5xl text-[var(--foreground)]">
              Criativa Store
            </p>
            <p className="mt-3 text-sm uppercase tracking-[0.45em] text-[var(--muted)]">
              Elegância no catálogo. Simplicidade na gestão.
            </p>
          </div>
        </section>

        <div className="flex items-center">
          <LoginForm />
        </div>
      </div>
    </div>
  );
}
