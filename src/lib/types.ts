export type StoreCategory = {
  id: string;
  name: string;
  slug: string;
  description: string | null;
  productCount: number;
};

export type StoreProduct = {
  id: string;
  slug: string;
  name: string;
  description: string;
  sku: string | null;
  price: number;
  compareAtPrice: number | null;
  stock: number;
  featured: boolean;
  active: boolean;
  imageUrl: string | null;
  sizes: string[];
  category: Pick<StoreCategory, "id" | "name" | "slug">;
};

export type CartLine = {
  key: string;
  productId: string;
  name: string;
  price: number;
  quantity: number;
  stock: number;
  sizeLabel: string | null;
};

export type CheckoutPayload = {
  customerName: string;
  customerPhone?: string;
  note?: string;
  items: Array<{
    productId: string;
    quantity: number;
    sizeLabel?: string | null;
  }>;
};

export type DashboardProduct = StoreProduct & {
  createdAt: string;
  updatedAt: string;
};

export type DashboardOrder = {
  id: string;
  customerName: string;
  customerPhone: string | null;
  note: string | null;
  status: string;
  subtotal: number;
  createdAt: string;
  items: Array<{
    id: string;
    productName: string;
    quantity: number;
    sizeLabel: string | null;
  }>;
};

export type DashboardSummary = {
  totalProducts: number;
  featuredProducts: number;
  lowStockProducts: number;
  pendingOrders: number;
  inventoryUnits: number;
};

export type DashboardData = {
  categories: StoreCategory[];
  products: DashboardProduct[];
  recentOrders: DashboardOrder[];
  summary: DashboardSummary;
};
