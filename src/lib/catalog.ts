import "server-only";

import { OrderStatus, Prisma } from "@prisma/client";

import prisma from "@/lib/db";
import type {
  DashboardData,
  DashboardOrder,
  DashboardProduct,
  StoreCategory,
  StoreProduct,
} from "@/lib/types";

type ProductWithCategory = Prisma.ProductGetPayload<{
  include: { category: true };
}>;

function readSizes(value: unknown) {
  if (!Array.isArray(value)) {
    return [];
  }

  return value.filter((item): item is string => typeof item === "string");
}

function mapStoreProduct(product: ProductWithCategory): StoreProduct {
  return {
    id: product.id,
    slug: product.slug,
    name: product.name,
    description: product.description,
    sku: product.sku,
    price: product.price.toNumber(),
    compareAtPrice: product.compareAtPrice?.toNumber() ?? null,
    stock: product.stock,
    featured: product.featured,
    active: product.active,
    imageUrl: product.imageUrl,
    sizes: readSizes(product.sizeOptions),
    category: {
      id: product.category.id,
      name: product.category.name,
      slug: product.category.slug,
    },
  };
}

function mapDashboardProduct(product: ProductWithCategory): DashboardProduct {
  return {
    ...mapStoreProduct(product),
    createdAt: product.createdAt.toISOString(),
    updatedAt: product.updatedAt.toISOString(),
  };
}

function mapDashboardOrder(
  order: Prisma.OrderGetPayload<{
    include: {
      items: {
        orderBy: {
          productName: "asc";
        };
      };
    };
  }>,
): DashboardOrder {
  return {
    id: order.id,
    customerName: order.customerName,
    customerPhone: order.customerPhone,
    note: order.note,
    status: order.status,
    subtotal: order.subtotal.toNumber(),
    createdAt: order.createdAt.toISOString(),
    items: order.items.map((item) => ({
      id: item.id,
      productName: item.productName,
      quantity: item.quantity,
      sizeLabel: item.sizeLabel,
    })),
  };
}

function mapCategory(
  category: Prisma.CategoryGetPayload<{
    include: {
      _count: {
        select: {
          products: true;
        };
      };
    };
  }>,
): StoreCategory {
  return {
    id: category.id,
    name: category.name,
    slug: category.slug,
    description: category.description,
    productCount: category._count.products,
  };
}

export async function getStorefrontData() {
  try {
    const [categories, products] = await Promise.all([
      prisma.category.findMany({
        include: {
          _count: {
            select: {
              products: {
                where: {
                  active: true,
                },
              },
            },
          },
        },
        orderBy: {
          name: "asc",
        },
      }),
      prisma.product.findMany({
        where: {
          active: true,
        },
        include: {
          category: true,
        },
        orderBy: [{ featured: "desc" }, { updatedAt: "desc" }],
      }),
    ]);

    return {
      categories: categories.map(mapCategory),
      products: products.map(mapStoreProduct),
      meta: {
        featuredCount: products.filter((product) => product.featured).length,
        totalUnits: products.reduce((total, product) => total + product.stock, 0),
      },
    };
  } catch (error) {
    console.error("Falha ao carregar os dados da vitrine.", error);

    return {
      categories: [] as StoreCategory[],
      products: [] as StoreProduct[],
      meta: {
        featuredCount: 0,
        totalUnits: 0,
      },
    };
  }
}

export async function getAllCategories() {
  const categories = await prisma.category.findMany({
    include: {
      _count: {
        select: {
          products: true,
        },
      },
    },
    orderBy: {
      name: "asc",
    },
  });

  return categories.map(mapCategory);
}

export async function getAdminDashboardData(): Promise<DashboardData> {
  const [categories, products, recentOrders] = await Promise.all([
    prisma.category.findMany({
      include: {
        _count: {
          select: {
            products: true,
          },
        },
      },
      orderBy: {
        name: "asc",
      },
    }),
    prisma.product.findMany({
      include: {
        category: true,
      },
      orderBy: [{ updatedAt: "desc" }, { name: "asc" }],
    }),
    prisma.order.findMany({
      include: {
        items: {
          orderBy: {
            productName: "asc",
          },
        },
      },
      orderBy: {
        createdAt: "desc",
      },
      take: 5,
    }),
  ]);

  return {
    categories: categories.map(mapCategory),
    products: products.map(mapDashboardProduct),
    recentOrders: recentOrders.map(mapDashboardOrder),
    summary: {
      totalProducts: products.length,
      featuredProducts: products.filter((product) => product.featured).length,
      lowStockProducts: products.filter((product) => product.stock <= 5).length,
      pendingOrders: recentOrders.filter(
        (order) => order.status === OrderStatus.WHATSAPP_PENDING,
      ).length,
      inventoryUnits: products.reduce((total, product) => total + product.stock, 0),
    },
  };
}

export async function getProductForEdit(productId: string) {
  const product = await prisma.product.findUnique({
    where: {
      id: productId,
    },
    include: {
      category: true,
    },
  });

  if (!product) {
    return null;
  }

  return mapDashboardProduct(product);
}
