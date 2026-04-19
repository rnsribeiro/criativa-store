import { Prisma } from "@prisma/client";
import { z } from "zod";

import prisma from "@/lib/db";
import type { CartLine, CheckoutPayload } from "@/lib/types";
import {
  buildWhatsAppCheckoutMessage,
  formatWhatsAppPhone,
} from "@/lib/utils";

const checkoutSchema = z.object({
  customerName: z.string().trim().min(3, "Informe o nome do cliente."),
  customerPhone: z
    .string()
    .trim()
    .max(30)
    .optional()
    .or(z.literal("")),
  note: z.string().trim().max(280).optional().or(z.literal("")),
  items: z
    .array(
      z.object({
        productId: z.string().trim().min(1),
        quantity: z.number().int().min(1),
        sizeLabel: z.string().trim().max(30).nullable().optional(),
      }),
    )
    .min(1, "Adicione pelo menos um produto."),
});

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as CheckoutPayload;
    const parsed = checkoutSchema.safeParse(body);

    if (!parsed.success) {
      return Response.json(
        { error: "Dados inválidos para finalizar o pedido." },
        { status: 400 },
      );
    }

    const whatsappPhone = formatWhatsAppPhone(
      process.env.NEXT_PUBLIC_WHATSAPP_PHONE ?? "",
    );

    if (!whatsappPhone) {
      return Response.json(
        { error: "Configure o número do WhatsApp no arquivo .env." },
        { status: 500 },
      );
    }

    const { customerName, customerPhone, note, items } = parsed.data;
    const groupedQuantity = new Map<string, number>();

    for (const item of items) {
      const currentQuantity = groupedQuantity.get(item.productId) ?? 0;
      groupedQuantity.set(item.productId, currentQuantity + item.quantity);
    }

    const productIds = [...new Set(items.map((item) => item.productId))];
    const products = await prisma.product.findMany({
      where: {
        id: {
          in: productIds,
        },
        active: true,
      },
      include: {
        category: true,
      },
    });

    if (products.length !== productIds.length) {
      return Response.json(
        { error: "Algum produto não está mais disponível." },
        { status: 409 },
      );
    }

    const productMap = new Map(products.map((product) => [product.id, product]));

    for (const [productId, quantity] of groupedQuantity.entries()) {
      const product = productMap.get(productId);

      if (!product || product.stock < quantity) {
        return Response.json(
          { error: "O estoque mudou. Atualize a página e tente novamente." },
          { status: 409 },
        );
      }
    }

    const lineItems = items.map((item) => {
      const product = productMap.get(item.productId)!;
      const unitPrice = product.price.toNumber();
      const totalPrice = unitPrice * item.quantity;

      return {
        productId: product.id,
        productName: product.name,
        quantity: item.quantity,
        sizeLabel: item.sizeLabel ?? null,
        unitPrice,
        totalPrice,
      };
    });

    const subtotal = lineItems.reduce((total, item) => total + item.totalPrice, 0);

    const order = await prisma.order.create({
      data: {
        customerName,
        customerPhone: customerPhone || null,
        note: note || null,
        subtotal: new Prisma.Decimal(subtotal),
        items: {
          create: lineItems.map((item) => ({
            productId: item.productId,
            productName: item.productName,
            quantity: item.quantity,
            sizeLabel: item.sizeLabel,
            unitPrice: new Prisma.Decimal(item.unitPrice),
            totalPrice: new Prisma.Decimal(item.totalPrice),
          })),
        },
      },
      include: {
        items: true,
      },
    });

    const cartLines: CartLine[] = lineItems.map((item) => ({
      key: `${item.productId}:${item.sizeLabel ?? "padrao"}`,
      productId: item.productId,
      name: item.productName,
      price: item.unitPrice,
      quantity: item.quantity,
      stock: item.quantity,
      sizeLabel: item.sizeLabel,
    }));

    const orderCode = `#${order.id.slice(-6).toUpperCase()}`;
    const message = buildWhatsAppCheckoutMessage({
      storeName: process.env.NEXT_PUBLIC_STORE_NAME ?? "Criativa Store",
      orderCode,
      customerName,
      customerPhone: customerPhone || null,
      note: note || null,
      subtotal,
      items: cartLines,
    });

    const whatsappUrl = `https://wa.me/${whatsappPhone}?text=${encodeURIComponent(message)}`;

    return Response.json({
      orderId: order.id,
      orderCode,
      whatsappUrl,
    });
  } catch (error) {
    console.error("Falha ao gerar checkout por WhatsApp.", error);

    return Response.json(
      { error: "Não foi possível gerar o pedido agora." },
      { status: 500 },
    );
  }
}
