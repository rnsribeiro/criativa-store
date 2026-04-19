"use client";

import { useActionState } from "react";

import {
  loginAdminAction,
  type LoginActionState,
} from "@/app/actions/auth";

const initialState: LoginActionState = {
  error: null,
};

export function LoginForm() {
  const [state, formAction, pending] = useActionState(
    loginAdminAction,
    initialState,
  );

  return (
    <form
      action={formAction}
      className="grid gap-5 rounded-[2rem] border border-[var(--border)] bg-black/45 p-8 shadow-[0_28px_90px_rgba(0,0,0,0.32)] backdrop-blur"
    >
      <div>
        <p className="text-xs uppercase tracking-[0.45em] text-[var(--muted)]">
          Acesso restrito
        </p>
        <h1 className="mt-3 text-4xl font-semibold text-[var(--foreground)]">
          Painel da Criativa Store
        </h1>
        <p className="mt-3 text-sm text-[var(--muted)]">
          Use as credenciais configuradas no `.env` para gerenciar catálogo,
          preços e estoque.
        </p>
      </div>

      <label className="space-y-2 text-sm text-[var(--muted)]">
        <span>Usuário</span>
        <input
          name="username"
          required
          autoComplete="username"
          className="input-field"
          placeholder="admin"
        />
      </label>

      <label className="space-y-2 text-sm text-[var(--muted)]">
        <span>Senha</span>
        <input
          name="password"
          type="password"
          required
          autoComplete="current-password"
          className="input-field"
          placeholder="Sua senha do painel"
        />
      </label>

      {state.error ? (
        <p className="rounded-2xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-100">
          {state.error}
        </p>
      ) : null}

      <button
        type="submit"
        disabled={pending}
        className="rounded-full bg-[var(--accent)] px-6 py-3 text-sm font-semibold text-black transition hover:bg-[var(--accent-strong)] disabled:cursor-not-allowed disabled:opacity-70"
      >
        {pending ? "Entrando..." : "Entrar no painel"}
      </button>
    </form>
  );
}
