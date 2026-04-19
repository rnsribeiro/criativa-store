"use client";

import {
  MessageCircleMore,
  Minus,
  Plus,
  ShoppingBag,
  Trash2,
  X,
} from "lucide-react";
import { useEffect, useEffectEvent } from "react";

import type { CartLine } from "@/lib/types";
import { formatCurrency } from "@/lib/utils";

type CustomerDetails = {
  customerName: string;
  customerPhone: string;
  note: string;
};

type CartDrawerProps = {
  open: boolean;
  onClose: () => void;
  items: CartLine[];
  total: number;
  customerDetails: CustomerDetails;
  onCustomerChange: (field: keyof CustomerDetails, value: string) => void;
  onIncreaseQuantity: (key: string) => void;
  onDecreaseQuantity: (key: string) => void;
  onRemoveItem: (key: string) => void;
  onCheckout: () => void;
  isCheckoutPending: boolean;
  feedback: string | null;
};

export function CartDrawer({
  open,
  onClose,
  items,
  total,
  customerDetails,
  onCustomerChange,
  onIncreaseQuantity,
  onDecreaseQuantity,
  onRemoveItem,
  onCheckout,
  isCheckoutPending,
  feedback,
}: CartDrawerProps) {
  const closeOnEscape = useEffectEvent(() => {
    onClose();
  });

  useEffect(() => {
    if (!open) {
      return;
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        closeOnEscape();
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [open]);

  return (
    <div
      className={`fixed inset-0 z-50 transition ${
        open ? "pointer-events-auto" : "pointer-events-none"
      }`}
      aria-hidden={!open}
    >
      <button
        type="button"
        onClick={onClose}
        className={`absolute inset-0 bg-black/70 backdrop-blur-sm transition ${
          open ? "opacity-100" : "opacity-0"
        }`}
      />

      <aside
        className={`absolute bottom-0 left-0 right-0 max-h-[88vh] overflow-y-auto rounded-t-[2rem] border border-[var(--border)] bg-[#0b0b0b] p-5 shadow-[0_-25px_80px_rgba(0,0,0,0.45)] transition duration-300 md:bottom-0 md:left-auto md:right-0 md:top-0 md:max-h-none md:w-[430px] md:rounded-none md:rounded-l-[2rem] ${
          open
            ? "translate-y-0 md:translate-x-0"
            : "translate-y-full md:translate-x-full md:translate-y-0"
        }`}
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-xs uppercase tracking-[0.35em] text-[var(--muted)]">
              Seu carrinho
            </p>
            <h2 className="mt-2 text-3xl font-semibold text-[var(--foreground)]">
              Pedido pelo WhatsApp
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="rounded-full border border-[var(--border)] p-2 text-[var(--foreground)]"
          >
            <X className="size-5" />
          </button>
        </div>

        {items.length === 0 ? (
          <div className="mt-10 rounded-[1.75rem] border border-dashed border-[var(--border)] bg-white/4 p-8 text-center">
            <ShoppingBag className="mx-auto size-10 text-[var(--accent)]" />
            <p className="mt-4 text-xl font-semibold text-[var(--foreground)]">
              Seu carrinho está vazio
            </p>
            <p className="mt-2 text-sm text-[var(--muted)]">
              Adicione peças do catálogo para montar o pedido.
            </p>
          </div>
        ) : (
          <>
            <div className="mt-6 space-y-4">
              {items.map((item) => (
                <article
                  key={item.key}
                  className="rounded-[1.5rem] border border-[var(--border)] bg-white/4 p-4"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <h3 className="text-lg font-semibold text-[var(--foreground)]">
                        {item.name}
                      </h3>
                      <p className="mt-1 text-sm text-[var(--muted)]">
                        {item.sizeLabel ? `Tamanho ${item.sizeLabel}` : "Tamanho único"}
                      </p>
                      <p className="mt-2 text-sm text-[var(--foreground)]">
                        {formatCurrency(item.price)}
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() => onRemoveItem(item.key)}
                      className="rounded-full border border-red-500/30 p-2 text-red-200"
                    >
                      <Trash2 className="size-4" />
                    </button>
                  </div>

                  <div className="mt-4 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => onDecreaseQuantity(item.key)}
                        className="rounded-full border border-[var(--border)] p-2 text-[var(--foreground)]"
                      >
                        <Minus className="size-4" />
                      </button>

                      <span className="min-w-8 text-center text-sm font-semibold text-[var(--foreground)]">
                        {item.quantity}
                      </span>

                      <button
                        type="button"
                        onClick={() => onIncreaseQuantity(item.key)}
                        className="rounded-full border border-[var(--border)] p-2 text-[var(--foreground)]"
                      >
                        <Plus className="size-4" />
                      </button>
                    </div>

                    <p className="text-lg font-semibold text-[var(--foreground)]">
                      {formatCurrency(item.price * item.quantity)}
                    </p>
                  </div>
                </article>
              ))}
            </div>

            <div className="mt-6 rounded-[1.75rem] border border-[var(--border)] bg-white/4 p-5">
              <div className="flex items-center justify-between text-sm text-[var(--muted)]">
                <span>Subtotal</span>
                <span className="text-2xl font-semibold text-[var(--foreground)]">
                  {formatCurrency(total)}
                </span>
              </div>
            </div>

            <div className="mt-6 grid gap-4">
              <label className="space-y-2 text-sm text-[var(--muted)]">
                <span>Seu nome</span>
                <input
                  value={customerDetails.customerName}
                  onChange={(event) =>
                    onCustomerChange("customerName", event.target.value)
                  }
                  className="input-field"
                  placeholder="Quem está fazendo o pedido?"
                />
              </label>

              <label className="space-y-2 text-sm text-[var(--muted)]">
                <span>Telefone</span>
                <input
                  value={customerDetails.customerPhone}
                  onChange={(event) =>
                    onCustomerChange("customerPhone", event.target.value)
                  }
                  className="input-field"
                  placeholder="Opcional"
                />
              </label>

              <label className="space-y-2 text-sm text-[var(--muted)]">
                <span>Observações</span>
                <textarea
                  value={customerDetails.note}
                  onChange={(event) => onCustomerChange("note", event.target.value)}
                  rows={4}
                  className="input-field min-h-28 resize-y"
                  placeholder="Ex.: Quero confirmar disponibilidade no tamanho M."
                />
              </label>
            </div>

            {feedback ? (
              <p className="mt-4 rounded-2xl border border-[var(--border)] bg-white/5 px-4 py-3 text-sm text-[var(--foreground)]">
                {feedback}
              </p>
            ) : null}

            <button
              type="button"
              disabled={isCheckoutPending}
              onClick={onCheckout}
              className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[var(--accent)] px-5 py-3 text-sm font-semibold text-black hover:bg-[var(--accent-strong)] disabled:cursor-not-allowed disabled:opacity-70"
            >
              <MessageCircleMore className="size-4" />
              {isCheckoutPending
                ? "Gerando mensagem..."
                : "Finalizar pedido no WhatsApp"}
            </button>
          </>
        )}
      </aside>
    </div>
  );
}
