"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { z } from "zod";

import { requireAdminSession } from "@/lib/auth";
import prisma from "@/lib/db";
import { deleteProductImage, saveProductImage } from "@/lib/uploads";
import { normalizeOptionalText, parseSizes, slugify } from "@/lib/utils";

const productSchema = z.object({
  name: z.string().trim().min(3, "Informe um nome válido."),
  description: z.string().trim().min(12, "Adicione uma descrição mais completa."),
  categoryId: z.string().trim().min(1, "Selecione uma categoria."),
  price: z.coerce.number().positive("O preço deve ser maior que zero."),
  compareAtPrice: z
    .preprocess(
      (value) => (value === "" || value === null ? undefined : value),
      z.coerce.number().positive().optional(),
    )
    .optional(),
  stock: z.coerce.number().int().min(0, "O estoque não pode ser negativo."),
  sku: z
    .preprocess(
      (value) => (value === "" || value === null ? undefined : value),
      z.string().trim().max(50).optional(),
    )
    .optional(),
  imageUrl: z
    .preprocess(
      (value) => (value === "" || value === null ? undefined : value),
      z.string().trim().max(500).optional(),
    )
    .optional(),
  sizes: z
    .preprocess(
      (value) => (value === "" || value === null ? undefined : value),
      z.string().trim().max(120).optional(),
    )
    .optional(),
  featured: z.boolean(),
  active: z.boolean(),
});

const imageUrlSchema = z.string().trim().url().max(500);

async function buildUniqueSlug(name: string, productId?: string) {
  const baseSlug = slugify(name);
  let currentSlug = baseSlug;
  let counter = 2;

  while (true) {
    const existingProduct = await prisma.product.findFirst({
      where: {
        slug: currentSlug,
        ...(productId ? { id: { not: productId } } : {}),
      },
      select: {
        id: true,
      },
    });

    if (!existingProduct) {
      return currentSlug;
    }

    currentSlug = `${baseSlug}-${counter}`;
    counter += 1;
  }
}

async function parseProductForm(formData: FormData) {
  const parsed = productSchema.safeParse({
    name: formData.get("name"),
    description: formData.get("description"),
    categoryId: formData.get("categoryId"),
    price: formData.get("price"),
    compareAtPrice: formData.get("compareAtPrice"),
    stock: formData.get("stock"),
    sku: formData.get("sku"),
    imageUrl: formData.get("imageUrl"),
    sizes: formData.get("sizes"),
    featured: formData.get("featured") === "on",
    active: formData.get("active") === "on",
  });

  if (!parsed.success) {
    return null;
  }

  const category = await prisma.category.findUnique({
    where: {
      id: parsed.data.categoryId,
    },
    select: {
      id: true,
    },
  });

  if (!category) {
    return null;
  }

  return {
    ...parsed.data,
    sku: normalizeOptionalText(parsed.data.sku ?? null),
    imageUrl: normalizeOptionalText(parsed.data.imageUrl ?? null),
    sizeOptions: parseSizes(parsed.data.sizes ?? null),
  };
}

async function resolveProductImage(
  formData: FormData,
  currentImageUrl: string | null = null,
) {
  const imageUrlInput = normalizeOptionalText(formData.get("imageUrl"));
  const imageFile = formData.get("imageFile");
  let nextImageUrl = imageUrlInput;

  if (imageFile instanceof File && imageFile.size > 0) {
    nextImageUrl = await saveProductImage(imageFile);
  } else if (imageUrlInput && !imageUrlSchema.safeParse(imageUrlInput).success) {
    throw new Error("URL de imagem inválida.");
  }

  if (currentImageUrl && currentImageUrl !== nextImageUrl) {
    await deleteProductImage(currentImageUrl);
  }

  return nextImageUrl;
}

function refreshStorePages() {
  revalidatePath("/");
  revalidatePath("/admin");
}

export async function createProductAction(formData: FormData) {
  await requireAdminSession();

  const data = await parseProductForm(formData);

  if (!data) {
    redirect("/admin?status=erro-validacao");
  }

  try {
    data.imageUrl = await resolveProductImage(formData);
  } catch {
    redirect("/admin?status=erro-upload");
  }

  const slug = await buildUniqueSlug(data.name);

  await prisma.product.create({
    data: {
      name: data.name,
      slug,
      description: data.description,
      categoryId: data.categoryId,
      price: data.price,
      compareAtPrice: data.compareAtPrice ?? null,
      stock: data.stock,
      sku: data.sku,
      imageUrl: data.imageUrl,
      sizeOptions: data.sizeOptions,
      featured: data.featured,
      active: data.active,
    },
  });

  refreshStorePages();
  redirect("/admin?status=produto-criado");
}

export async function updateProductAction(productId: string, formData: FormData) {
  await requireAdminSession();

  const data = await parseProductForm(formData);
  const currentProduct = await prisma.product.findUnique({
    where: {
      id: productId,
    },
    select: {
      imageUrl: true,
    },
  });

  if (!data || !currentProduct) {
    redirect(`/admin/produtos/${productId}?status=erro-validacao`);
  }

  try {
    data.imageUrl = await resolveProductImage(formData, currentProduct.imageUrl);
  } catch {
    redirect(`/admin/produtos/${productId}?status=erro-upload`);
  }

  const slug = await buildUniqueSlug(data.name, productId);

  await prisma.product.update({
    where: {
      id: productId,
    },
    data: {
      name: data.name,
      slug,
      description: data.description,
      categoryId: data.categoryId,
      price: data.price,
      compareAtPrice: data.compareAtPrice ?? null,
      stock: data.stock,
      sku: data.sku,
      imageUrl: data.imageUrl,
      sizeOptions: data.sizeOptions,
      featured: data.featured,
      active: data.active,
    },
  });

  refreshStorePages();
  redirect("/admin?status=produto-atualizado");
}

export async function deleteProductAction(productId: string) {
  await requireAdminSession();

  const product = await prisma.product.findUnique({
    where: {
      id: productId,
    },
    select: {
      imageUrl: true,
    },
  });

  const relatedOrders = await prisma.orderItem.count({
    where: {
      productId,
    },
  });

  if (relatedOrders > 0) {
    await prisma.product.update({
      where: {
        id: productId,
      },
      data: {
        active: false,
        stock: 0,
      },
    });

    refreshStorePages();
    redirect("/admin?status=produto-desativado");
  }

  await prisma.product.delete({
    where: {
      id: productId,
    },
  });

  await deleteProductImage(product?.imageUrl ?? null);
  refreshStorePages();
  redirect("/admin?status=produto-removido");
}
