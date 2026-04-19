/* eslint-disable @next/next/no-img-element */

import { createProductAction, updateProductAction } from "@/app/actions/admin";
import type { DashboardProduct, StoreCategory } from "@/lib/types";

type ProductFormProps = {
  categories: StoreCategory[];
  product?: DashboardProduct;
};

export function ProductForm({ categories, product }: ProductFormProps) {
  const formAction = product
    ? updateProductAction.bind(null, product.id)
    : createProductAction;

  return (
    <form
      action={formAction}
      className="grid gap-4 rounded-[2rem] border border-[var(--border)] bg-black/35 p-6 shadow-[0_24px_70px_rgba(0,0,0,0.22)]"
    >
      <div className="space-y-2">
        <p className="text-xs uppercase tracking-[0.4em] text-[var(--muted)]">
          {product ? "Editar produto" : "Novo produto"}
        </p>
        <h2 className="text-2xl font-semibold text-[var(--foreground)]">
          {product ? product.name : "Cadastrar item do catálogo"}
        </h2>
        <p className="text-sm text-[var(--muted)]">
          Cadastre preço, estoque, categoria e detalhes para manter a vitrine
          sempre atualizada.
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <label className="space-y-2 text-sm text-[var(--muted)]">
          <span>Nome do produto</span>
          <input
            name="name"
            required
            defaultValue={product?.name ?? ""}
            className="input-field"
            placeholder="Ex.: Vestido Midi Floral"
          />
        </label>

        <label className="space-y-2 text-sm text-[var(--muted)]">
          <span>Categoria</span>
          <select
            name="categoryId"
            required
            defaultValue={product?.category.id ?? categories[0]?.id ?? ""}
            className="input-field"
          >
            {categories.map((category) => (
              <option key={category.id} value={category.id}>
                {category.name}
              </option>
            ))}
          </select>
        </label>

        <label className="space-y-2 text-sm text-[var(--muted)]">
          <span>Preço</span>
          <input
            name="price"
            required
            type="number"
            step="0.01"
            min="0"
            defaultValue={product?.price ?? ""}
            className="input-field"
            placeholder="0.00"
          />
        </label>

        <label className="space-y-2 text-sm text-[var(--muted)]">
          <span>Preço promocional anterior</span>
          <input
            name="compareAtPrice"
            type="number"
            step="0.01"
            min="0"
            defaultValue={product?.compareAtPrice ?? ""}
            className="input-field"
            placeholder="Opcional"
          />
        </label>

        <label className="space-y-2 text-sm text-[var(--muted)]">
          <span>Quantidade em estoque</span>
          <input
            name="stock"
            required
            type="number"
            min="0"
            defaultValue={product?.stock ?? 0}
            className="input-field"
          />
        </label>

        <label className="space-y-2 text-sm text-[var(--muted)]">
          <span>SKU</span>
          <input
            name="sku"
            defaultValue={product?.sku ?? ""}
            className="input-field"
            placeholder="Ex.: CRI-VES-001"
          />
        </label>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <label className="space-y-2 text-sm text-[var(--muted)]">
          <span>URL da imagem</span>
          <input
            name="imageUrl"
            type="url"
            defaultValue={product?.imageUrl ?? ""}
            className="input-field"
            placeholder="https://..."
          />
        </label>

        <label className="space-y-2 text-sm text-[var(--muted)]">
          <span>Upload da imagem</span>
          <input
            name="imageFile"
            type="file"
            accept="image/png,image/jpeg,image/webp"
            className="input-field file:mr-3 file:rounded-full file:border-0 file:bg-[var(--accent)] file:px-4 file:py-2 file:text-sm file:font-semibold file:text-black"
          />
          <span className="block text-xs text-[var(--muted)]/80">
            Se você enviar um arquivo, ele terá prioridade sobre a URL.
          </span>
        </label>

        <label className="space-y-2 text-sm text-[var(--muted)]">
          <span>Tamanhos</span>
          <input
            name="sizes"
            defaultValue={product?.sizes.join(", ") ?? ""}
            className="input-field"
            placeholder="P, M, G, GG"
          />
        </label>
      </div>

      {product?.imageUrl ? (
        <div className="rounded-[1.5rem] border border-[var(--border)] bg-white/5 p-4">
          <p className="text-xs uppercase tracking-[0.35em] text-[var(--muted)]">
            Imagem atual
          </p>
          <div className="mt-4 overflow-hidden rounded-[1.25rem] border border-[var(--border)] bg-black/30">
            <img
              src={product.imageUrl}
              alt={product.name}
              className="h-72 w-full object-cover"
            />
          </div>
        </div>
      ) : null}

      <label className="space-y-2 text-sm text-[var(--muted)]">
        <span>Descrição</span>
        <textarea
          name="description"
          required
          rows={5}
          defaultValue={product?.description ?? ""}
          className="input-field min-h-32 resize-y"
          placeholder="Descreva modelagem, tecido, estilo e diferenciais da peça."
        />
      </label>

      <div className="flex flex-wrap gap-4">
        <label className="inline-flex items-center gap-3 rounded-full border border-[var(--border)] bg-white/5 px-4 py-2 text-sm text-[var(--foreground)]">
          <input
            name="featured"
            type="checkbox"
            defaultChecked={product?.featured ?? true}
            className="size-4 accent-[var(--accent)]"
          />
          Produto em destaque
        </label>

        <label className="inline-flex items-center gap-3 rounded-full border border-[var(--border)] bg-white/5 px-4 py-2 text-sm text-[var(--foreground)]">
          <input
            name="active"
            type="checkbox"
            defaultChecked={product?.active ?? true}
            className="size-4 accent-[var(--accent)]"
          />
          Exibir na vitrine
        </label>
      </div>

      <div className="flex flex-wrap gap-3">
        <button
          type="submit"
          className="rounded-full bg-[var(--accent)] px-6 py-3 text-sm font-semibold text-black transition hover:bg-[var(--accent-strong)]"
        >
          {product ? "Salvar alterações" : "Cadastrar produto"}
        </button>
      </div>
    </form>
  );
}
