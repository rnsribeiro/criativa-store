import type { CartLine } from "@/lib/types";

const currencyFormatter = new Intl.NumberFormat("pt-BR", {
  style: "currency",
  currency: "BRL",
});

const dateFormatter = new Intl.DateTimeFormat("pt-BR", {
  dateStyle: "short",
  timeStyle: "short",
});

export function formatCurrency(value: number) {
  return currencyFormatter.format(value);
}

export function formatDate(value: string | Date) {
  return dateFormatter.format(new Date(value));
}

export function slugify(value: string) {
  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export function normalizeOptionalText(value: FormDataEntryValue | string | null) {
  if (!value) {
    return null;
  }

  const normalized = String(value).trim();
  return normalized.length > 0 ? normalized : null;
}

export function parseSizes(value: FormDataEntryValue | string | null) {
  const normalized = normalizeOptionalText(value);

  if (!normalized) {
    return [];
  }

  return normalized
    .split(",")
    .map((size) => size.trim())
    .filter(Boolean);
}

export function formatWhatsAppPhone(phone: string) {
  return phone.replace(/\D/g, "");
}

type CheckoutMessageInput = {
  storeName: string;
  orderCode: string;
  customerName: string;
  customerPhone?: string | null;
  note?: string | null;
  subtotal: number;
  items: CartLine[];
};

export function buildWhatsAppCheckoutMessage({
  storeName,
  orderCode,
  customerName,
  customerPhone,
  note,
  subtotal,
  items,
}: CheckoutMessageInput) {
  const lines = [
    `Olá! Quero fechar um pedido na ${storeName}.`,
    `Pedido: ${orderCode}`,
    "",
    "Itens selecionados:",
    ...items.map((item) => {
      const sizeLabel = item.sizeLabel ? ` | Tam: ${item.sizeLabel}` : "";
      const lineTotal = item.price * item.quantity;
      return `- ${item.name}${sizeLabel} | Qtd: ${item.quantity} | ${formatCurrency(lineTotal)}`;
    }),
    "",
    `Subtotal: ${formatCurrency(subtotal)}`,
    `Cliente: ${customerName}`,
  ];

  if (customerPhone) {
    lines.push(`Telefone: ${customerPhone}`);
  }

  if (note) {
    lines.push(`Observações: ${note}`);
  }

  lines.push("", "Fico no aguardo para confirmar disponibilidade e pagamento.");

  return lines.join("\n");
}
