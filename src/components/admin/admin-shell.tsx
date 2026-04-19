import Link from "next/link";
import type { ReactNode } from "react";

import { logoutAdminAction } from "@/app/actions/auth";

type AdminShellProps = {
  username: string;
  title: string;
  description: string;
  children: ReactNode;
};

export function AdminShell({
  username,
  title,
  description,
  children,
}: AdminShellProps) {
  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top,#2b2117,transparent_34%),radial-gradient(circle_at_bottom,#1a1611,transparent_22%),#050505] px-4 py-6 text-[var(--foreground)] sm:px-6 lg:px-8">
      <div className="mx-auto flex max-w-7xl flex-col gap-6">
        <header className="rounded-[2rem] border border-[var(--border)] bg-black/40 p-6 shadow-[0_20px_80px_rgba(0,0,0,0.35)] backdrop-blur">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div className="space-y-3">
              <p className="text-xs uppercase tracking-[0.45em] text-[var(--muted)]">
                Painel administrativo
              </p>
              <div>
                <h1 className="text-4xl font-semibold text-[var(--foreground)]">
                  {title}
                </h1>
                <p className="mt-2 max-w-2xl text-base text-[var(--muted)]">
                  {description}
                </p>
              </div>
            </div>

            <div className="flex flex-col gap-3 rounded-[1.5rem] border border-[var(--border)] bg-white/5 p-4 text-sm text-[var(--muted)] sm:flex-row sm:items-center sm:justify-between sm:gap-6">
              <div>
                <p className="text-xs uppercase tracking-[0.35em]">Sessão ativa</p>
                <p className="mt-1 text-base text-[var(--foreground)]">
                  {username}
                </p>
              </div>

              <div className="flex flex-wrap gap-3">
                <Link
                  href="/"
                  className="rounded-full border border-[var(--border)] px-4 py-2 text-sm font-medium text-[var(--foreground)] transition hover:border-[var(--accent)] hover:text-[var(--accent)]"
                >
                  Ver vitrine
                </Link>

                <form action={logoutAdminAction}>
                  <button
                    type="submit"
                    className="rounded-full bg-[var(--accent)] px-4 py-2 text-sm font-semibold text-black transition hover:bg-[var(--accent-strong)]"
                  >
                    Sair
                  </button>
                </form>
              </div>
            </div>
          </div>
        </header>

        {children}
      </div>
    </div>
  );
}
