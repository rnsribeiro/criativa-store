"use client";

import { Search, ShoppingBag } from "lucide-react";
import {
  startTransition,
  useDeferredValue,
  useEffect,
  useState,
} from "react";

import { CartDrawer } from "@/components/storefront/cart-drawer";
import { CartToast } from "@/components/storefront/cart-toast";
import { ProductCard } from "@/components/storefront/product-card";
import type { CartLine, StoreCategory, StoreProduct } from "@/lib/types";
import { formatCurrency } from "@/lib/utils";

const CART_STORAGE_KEY = "criativa-store-cart";
const CUSTOMER_STORAGE_KEY = "criativa-store-customer";

type CatalogBrowserProps = {
  categories: StoreCategory[];
  products: StoreProduct[];
};

type CustomerDetails = {
  customerName: string;
  customerPhone: string;
  note: string;
};

type CartToastState = {
  id: number;
  title: string;
  description: string;
  tone: "success" | "warning";
};

const initialCustomerDetails: CustomerDetails = {
  customerName: "",
  customerPhone: "",
  note: "",
};

export function CatalogBrowser({
  categories,
  products,
}: CatalogBrowserProps) {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("todos");
  const [cart, setCart] = useState<CartLine[]>([]);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [customerDetails, setCustomerDetails] =
    useState<CustomerDetails>(initialCustomerDetails);
  const [feedback, setFeedback] = useState<string | null>(null);
  const [isCheckoutPending, setIsCheckoutPending] = useState(false);
  const [cartToast, setCartToast] = useState<CartToastState | null>(null);
  const deferredSearch = useDeferredValue(searchTerm);

  useEffect(() => {
    const storedCart = window.localStorage.getItem(CART_STORAGE_KEY);
    const storedCustomerDetails = window.localStorage.getItem(CUSTOMER_STORAGE_KEY);

    if (storedCart) {
      try {
        setCart(JSON.parse(storedCart));
      } catch {
        window.localStorage.removeItem(CART_STORAGE_KEY);
      }
    }

    if (storedCustomerDetails) {
      try {
        setCustomerDetails(JSON.parse(storedCustomerDetails));
      } catch {
        window.localStorage.removeItem(CUSTOMER_STORAGE_KEY);
      }
    }
  }, []);

  useEffect(() => {
    window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    window.localStorage.setItem(
      CUSTOMER_STORAGE_KEY,
      JSON.stringify(customerDetails),
    );
  }, [customerDetails]);

  useEffect(() => {
    if (!cartToast) {
      return;
    }

    const timeoutId = window.setTimeout(() => {
      setCartToast(null);
    }, 3200);

    return () => {
      window.clearTimeout(timeoutId);
    };
  }, [cartToast]);

  const filteredProducts = products.filter((product) => {
    const normalizedSearch = deferredSearch.trim().toLowerCase();
    const matchesCategory =
      selectedCategory === "todos" || product.category.slug === selectedCategory;
    const matchesSearch =
      normalizedSearch.length === 0 ||
      product.name.toLowerCase().includes(normalizedSearch) ||
      product.description.toLowerCase().includes(normalizedSearch);

    return matchesCategory && matchesSearch;
  });

  const totalItems = cart.reduce((total, item) => total + item.quantity, 0);
  const cartTotal = cart.reduce(
    (total, item) => total + item.price * item.quantity,
    0,
  );

  function handleAddToCart(product: StoreProduct, sizeLabel: string | null) {
    setFeedback(null);
    let nextToast: CartToastState = {
      id: Date.now(),
      title: "Produto adicionado ao carrinho",
      description: `${product.name} foi adicionado com sucesso.`,
      tone: "success",
    };

    setCart((currentCart) => {
      const key = `${product.id}:${sizeLabel ?? "padrao"}`;
      const existingLine = currentCart.find((line) => line.key === key);

      if (existingLine) {
        if (existingLine.quantity >= existingLine.stock) {
          nextToast = {
            id: Date.now(),
            title: "Limite de estoque atingido",
            description: `${product.name} já está no máximo disponível para este tamanho.`,
            tone: "warning",
          };

          return currentCart;
        }

        nextToast = {
          id: Date.now(),
          title: "Quantidade atualizada",
          description: `${product.name} teve mais uma unidade adicionada ao carrinho.`,
          tone: "success",
        };

        return currentCart.map((line) =>
          line.key === key
            ? {
                ...line,
                quantity: Math.min(line.quantity + 1, line.stock),
              }
            : line,
          );
      }

      nextToast = {
        id: Date.now(),
        title: "Produto adicionado ao carrinho",
        description: `${product.name}${sizeLabel ? ` (${sizeLabel})` : ""} foi adicionado ao carrinho.`,
        tone: "success",
      };

      return [
        ...currentCart,
        {
          key,
          productId: product.id,
          name: product.name,
          price: product.price,
          quantity: 1,
          stock: product.stock,
          sizeLabel,
        },
      ];
    });

    setCartToast(nextToast);
  }

  function changeQuantity(key: string, amount: number) {
    setCart((currentCart) =>
      currentCart
        .map((line) => {
          if (line.key !== key) {
            return line;
          }

          return {
            ...line,
            quantity: Math.max(0, Math.min(line.quantity + amount, line.stock)),
          };
        })
        .filter((line) => line.quantity > 0),
    );
  }

  function removeItem(key: string) {
    setCart((currentCart) => currentCart.filter((line) => line.key !== key));
  }

  async function submitCheckout() {
    if (cart.length === 0) {
      setFeedback("Adicione pelo menos um item ao carrinho.");
      return;
    }

    if (!customerDetails.customerName.trim()) {
      setFeedback("Informe seu nome para gerar a mensagem do pedido.");
      setDrawerOpen(true);
      return;
    }

    setIsCheckoutPending(true);
    setFeedback(null);

    try {
      const response = await fetch("/api/checkout", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          customerName: customerDetails.customerName.trim(),
          customerPhone: customerDetails.customerPhone.trim() || undefined,
          note: customerDetails.note.trim() || undefined,
          items: cart.map((item) => ({
            productId: item.productId,
            quantity: item.quantity,
            sizeLabel: item.sizeLabel,
          })),
        }),
      });

      const result = await response.json();

      if (!response.ok) {
        setFeedback(result.error ?? "Não foi possível gerar o pedido.");
        return;
      }

      setFeedback("Pedido gerado. Redirecionando para o WhatsApp...");
      setCart([]);
      setCustomerDetails((currentDetails) => ({
        customerName: currentDetails.customerName,
        customerPhone: currentDetails.customerPhone,
        note: "",
      }));
      window.localStorage.removeItem(CART_STORAGE_KEY);
      window.location.assign(result.whatsappUrl);
    } catch {
      setFeedback("Não foi possível finalizar o pedido agora.");
    } finally {
      setIsCheckoutPending(false);
    }
  }

  function handleCheckoutClick() {
    startTransition(() => {
      void submitCheckout();
    });
  }

  return (
    <>
      <section className="rounded-[2rem] border border-[var(--border)] bg-black/30 p-4 shadow-[0_25px_80px_rgba(0,0,0,0.25)] sm:p-6">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-xl">
            <p className="text-xs uppercase tracking-[0.4em] text-[var(--muted)]">
              Catálogo da coleção
            </p>
            <h2 className="mt-3 text-4xl font-semibold text-[var(--foreground)]">
              Escolha peças, monte o carrinho e conclua no WhatsApp
            </h2>
          </div>

      <button
        type="button"
        onClick={() => {
          setDrawerOpen(true);
          setCartToast(null);
        }}
        className="inline-flex items-center justify-center gap-2 rounded-full bg-[var(--accent)] px-5 py-3 text-sm font-semibold text-black hover:bg-[var(--accent-strong)]"
      >
            <ShoppingBag className="size-4" />
            Ver carrinho
            <span className="rounded-full bg-black/85 px-2 py-0.5 text-xs text-white">
              {totalItems}
            </span>
          </button>
        </div>

        <div className="mt-6 grid gap-4 lg:grid-cols-[1.4fr_auto]">
          <label className="relative block">
            <Search className="pointer-events-none absolute left-4 top-1/2 size-4 -translate-y-1/2 text-[var(--muted)]" />
            <input
              value={searchTerm}
              onChange={(event) => setSearchTerm(event.target.value)}
              className="input-field pl-11"
              placeholder="Buscar vestidos, saias, blusas..."
            />
          </label>

          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setSelectedCategory("todos")}
              className={`rounded-full px-4 py-2 text-sm font-medium ${
                selectedCategory === "todos"
                  ? "bg-[var(--accent)] text-black"
                  : "border border-[var(--border)] bg-white/5 text-[var(--foreground)]"
              }`}
            >
              Todos
            </button>
            {categories.map((category) => (
              <button
                key={category.id}
                type="button"
                onClick={() => setSelectedCategory(category.slug)}
                className={`rounded-full px-4 py-2 text-sm font-medium ${
                  selectedCategory === category.slug
                    ? "bg-[var(--accent)] text-black"
                    : "border border-[var(--border)] bg-white/5 text-[var(--foreground)]"
                }`}
              >
                {category.name}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-4 flex items-center justify-between text-sm text-[var(--muted)]">
          <p>
            {filteredProducts.length} produtos encontrados
            {cartTotal > 0 ? ` • Carrinho ${formatCurrency(cartTotal)}` : ""}
          </p>
          <p className="hidden sm:block">
            Atualize o catálogo pelo painel sempre que o estoque mudar.
          </p>
        </div>
      </section>

      <div className="mt-8 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        {filteredProducts.length > 0 ? (
          filteredProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onAddToCart={handleAddToCart}
            />
          ))
        ) : (
          <div className="md:col-span-2 xl:col-span-3">
            <div className="rounded-[2rem] border border-dashed border-[var(--border)] bg-black/25 p-10 text-center">
              <p className="text-2xl font-semibold text-[var(--foreground)]">
                Nenhum produto encontrado
              </p>
              <p className="mt-3 text-[var(--muted)]">
                Ajuste a busca ou troque a categoria para visualizar outras peças.
              </p>
            </div>
          </div>
        )}
      </div>

      <button
        type="button"
        onClick={() => {
          setDrawerOpen(true);
          setCartToast(null);
        }}
        className="fixed bottom-4 right-4 z-20 inline-flex items-center gap-2 rounded-full bg-[var(--accent)] px-5 py-3 text-sm font-semibold text-black shadow-[0_18px_45px_rgba(201,168,118,0.35)] md:hidden"
      >
        <ShoppingBag className="size-4" />
        Carrinho
        <span className="rounded-full bg-black/85 px-2 py-0.5 text-xs text-white">
          {totalItems}
        </span>
      </button>

      <CartDrawer
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        items={cart}
        total={cartTotal}
        customerDetails={customerDetails}
        onCustomerChange={(field, value) =>
          setCustomerDetails((currentDetails) => ({
            ...currentDetails,
            [field]: value,
          }))
        }
        onIncreaseQuantity={(key) => changeQuantity(key, 1)}
        onDecreaseQuantity={(key) => changeQuantity(key, -1)}
        onRemoveItem={removeItem}
        onCheckout={handleCheckoutClick}
        isCheckoutPending={isCheckoutPending}
        feedback={feedback}
      />

      <CartToast
        toast={cartToast}
        onOpenCart={() => {
          setDrawerOpen(true);
          setCartToast(null);
        }}
        onClose={() => setCartToast(null)}
      />
    </>
  );
}
