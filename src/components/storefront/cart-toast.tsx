"use client";

import { AlertCircle, CheckCircle2, ShoppingBag, X } from "lucide-react";

type CartToastState = {
  id: number;
  title: string;
  description: string;
  tone: "success" | "warning";
};

type CartToastProps = {
  toast: CartToastState | null;
  onOpenCart: () => void;
  onClose: () => void;
};

export function CartToast({ toast, onOpenCart, onClose }: CartToastProps) {
  return (
    <div
      aria-live="polite"
      className={`fixed bottom-4 left-4 right-4 z-30 transition duration-300 sm:right-auto sm:w-[24rem] ${
        toast ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-6 opacity-0"
      }`}
    >
      {toast ? (
        <div className="rounded-[1.75rem] border border-[var(--border)] bg-[#0e0e0e]/95 p-4 shadow-[0_20px_60px_rgba(0,0,0,0.38)] backdrop-blur">
          <div className="flex items-start gap-3">
            <div
              className={`mt-0.5 rounded-full p-2 ${
                toast.tone === "success"
                  ? "bg-emerald-500/15 text-emerald-200"
                  : "bg-amber-500/15 text-amber-200"
              }`}
            >
              {toast.tone === "success" ? (
                <CheckCircle2 className="size-4" />
              ) : (
                <AlertCircle className="size-4" />
              )}
            </div>

            <div className="min-w-0 flex-1">
              <p className="text-sm font-semibold text-[var(--foreground)]">
                {toast.title}
              </p>
              <p className="mt-1 text-sm text-[var(--muted)]">
                {toast.description}
              </p>

              <button
                type="button"
                onClick={onOpenCart}
                className="mt-3 inline-flex items-center gap-2 rounded-full border border-[var(--border)] px-4 py-2 text-xs font-semibold text-[var(--foreground)] hover:border-[var(--accent)] hover:text-[var(--accent)]"
              >
                <ShoppingBag className="size-3.5" />
                Ver carrinho
              </button>
            </div>

            <button
              type="button"
              onClick={onClose}
              className="rounded-full border border-[var(--border)] p-2 text-[var(--muted)] hover:text-[var(--foreground)]"
            >
              <X className="size-4" />
            </button>
          </div>
        </div>
      ) : null}
    </div>
  );
}
