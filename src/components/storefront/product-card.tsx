"use client";

/* eslint-disable @next/next/no-img-element */

import { ShoppingBag, Sparkles } from "lucide-react";
import { useState } from "react";

import type { StoreProduct } from "@/lib/types";
import { formatCurrency } from "@/lib/utils";

type ProductCardProps = {
  product: StoreProduct;
  onAddToCart: (product: StoreProduct, sizeLabel: string | null) => void;
};

export function ProductCard({ product, onAddToCart }: ProductCardProps) {
  const [selectedSize, setSelectedSize] = useState(product.sizes[0] ?? "");
  const isOutOfStock = product.stock === 0;
  const isLowStock = product.stock > 0 && product.stock <= 3;

  return (
    <article className="group overflow-hidden rounded-[2rem] border border-[var(--border)] bg-black/30 shadow-[0_20px_70px_rgba(0,0,0,0.22)]">
      <div className="relative aspect-[4/5] overflow-hidden bg-[linear-gradient(180deg,rgba(201,168,118,0.22),rgba(20,20,20,0.85))]">
        {product.imageUrl ? (
          <img
            src={product.imageUrl}
            alt={product.name}
            className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full flex-col items-center justify-center gap-4 text-center text-[var(--foreground)]">
            <span className="rounded-full border border-[var(--border)] px-4 py-1 text-xs uppercase tracking-[0.35em] text-[var(--muted)]">
              {product.category.name}
            </span>
            <div className="space-y-2 px-8">
              <p className="font-script text-5xl leading-none text-[var(--accent-strong)]">
                CS
              </p>
              <p className="text-lg font-medium">{product.name}</p>
            </div>
          </div>
        )}

        <div className="absolute left-4 top-4 flex flex-wrap gap-2">
          {product.featured ? (
            <span className="inline-flex items-center gap-1 rounded-full bg-black/55 px-3 py-1 text-xs font-semibold text-[var(--accent-strong)] backdrop-blur">
              <Sparkles className="size-3.5" />
              Destaque
            </span>
          ) : null}

          {isLowStock ? (
            <span className="rounded-full bg-amber-500/85 px-3 py-1 text-xs font-semibold text-black">
              Últimas {product.stock}
            </span>
          ) : null}
        </div>
      </div>

      <div className="space-y-4 p-5">
        <div className="space-y-2">
          <p className="text-xs uppercase tracking-[0.35em] text-[var(--muted)]">
            {product.category.name}
          </p>
          <h3 className="text-2xl font-semibold text-[var(--foreground)]">
            {product.name}
          </h3>
          <p className="line-clamp-3 text-sm leading-6 text-[var(--muted)]">
            {product.description}
          </p>
        </div>

        <div className="flex items-end justify-between gap-4">
          <div>
            <p className="text-2xl font-semibold text-[var(--foreground)]">
              {formatCurrency(product.price)}
            </p>
            {product.compareAtPrice ? (
              <p className="text-sm text-[var(--muted)] line-through">
                {formatCurrency(product.compareAtPrice)}
              </p>
            ) : null}
          </div>

          <span className="rounded-full border border-[var(--border)] px-3 py-1 text-xs uppercase tracking-[0.25em] text-[var(--muted)]">
            {product.stock} un.
          </span>
        </div>

        {product.sizes.length > 0 ? (
          <div className="space-y-2">
            <p className="text-xs uppercase tracking-[0.35em] text-[var(--muted)]">
              Tamanhos
            </p>
            <div className="flex flex-wrap gap-2">
              {product.sizes.map((size) => (
                <button
                  key={size}
                  type="button"
                  onClick={() => setSelectedSize(size)}
                  className={`rounded-full border px-3 py-1 text-sm font-medium ${
                    selectedSize === size
                      ? "border-[var(--accent)] bg-[var(--accent)] text-black"
                      : "border-[var(--border)] bg-white/5 text-[var(--foreground)] hover:border-[var(--accent)]"
                  }`}
                >
                  {size}
                </button>
              ))}
            </div>
          </div>
        ) : null}

        <button
          type="button"
          disabled={isOutOfStock}
          onClick={() =>
            onAddToCart(product, product.sizes.length > 0 ? selectedSize : null)
          }
          className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[var(--accent)] px-4 py-3 text-sm font-semibold text-black shadow-[0_14px_35px_rgba(201,168,118,0.18)] hover:bg-[var(--accent-strong)] disabled:cursor-not-allowed disabled:bg-zinc-700 disabled:text-zinc-300"
        >
          <ShoppingBag className="size-4" />
          {isOutOfStock ? "Sem estoque" : "Adicionar ao carrinho"}
        </button>
      </div>
    </article>
  );
}
