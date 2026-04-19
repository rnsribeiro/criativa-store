import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  const categories = [
    {
      slug: "vestidos",
      name: "Vestidos",
      description: "Modelos casuais, midi e para ocasiões especiais.",
    },
    {
      slug: "saias",
      name: "Saias",
      description: "Saias modernas para looks elegantes e confortáveis.",
    },
    {
      slug: "blusas",
      name: "Blusas",
      description: "Blusas versáteis para o dia a dia e eventos.",
    },
    {
      slug: "conjuntos",
      name: "Conjuntos",
      description: "Peças coordenadas para praticidade com estilo.",
    },
    {
      slug: "calcas",
      name: "Calças",
      description: "Calças com ótimo caimento e acabamento refinado.",
    },
    {
      slug: "moda-festa",
      name: "Moda Festa",
      description: "Peças com brilho, renda e detalhes especiais.",
    },
  ];

  for (const category of categories) {
    await prisma.category.upsert({
      where: { slug: category.slug },
      update: category,
      create: category,
    });
  }

  const savedCategories = await prisma.category.findMany();
  const categoryBySlug = Object.fromEntries(
    savedCategories.map((category) => [category.slug, category]),
  );

  const products = [
    {
      slug: "vestido-midi-floral",
      name: "Vestido Midi Floral",
      description:
        "Vestido midi com estampa floral delicada, caimento leve e cintura marcada.",
      sku: "CRI-VES-001",
      imageUrl: "/products/vestido-midi-floral.svg",
      price: 189.9,
      compareAtPrice: 229.9,
      stock: 8,
      featured: true,
      active: true,
      sizeOptions: ["P", "M", "G"],
      categorySlug: "vestidos",
    },
    {
      slug: "saia-plissada-classica",
      name: "Saia Plissada Clássica",
      description:
        "Saia plissada com movimento elegante e tecido confortável para diferentes ocasiões.",
      sku: "CRI-SAI-002",
      imageUrl: "/products/saia-plissada-classica.svg",
      price: 129.9,
      compareAtPrice: 159.9,
      stock: 5,
      featured: true,
      active: true,
      sizeOptions: ["P", "M", "G"],
      categorySlug: "saias",
    },
    {
      slug: "blusa-renda-premium",
      name: "Blusa Renda Premium",
      description:
        "Blusa com detalhes em renda e acabamento sofisticado para produções elegantes.",
      sku: "CRI-BLU-003",
      imageUrl: "/products/blusa-renda-premium.svg",
      price: 99.9,
      compareAtPrice: 119.9,
      stock: 12,
      featured: false,
      active: true,
      sizeOptions: ["P", "M", "G", "GG"],
      categorySlug: "blusas",
    },
    {
      slug: "conjunto-alfaiataria-soft",
      name: "Conjunto Alfaiataria Soft",
      description:
        "Conjunto moderno com modelagem alinhada e tecido de toque macio.",
      sku: "CRI-CON-004",
      imageUrl: "/products/conjunto-alfaiataria-soft.svg",
      price: 249.9,
      compareAtPrice: 289.9,
      stock: 4,
      featured: true,
      active: true,
      sizeOptions: ["M", "G"],
      categorySlug: "conjuntos",
    },
    {
      slug: "calca-pantalona-elegance",
      name: "Calça Pantalona Elegance",
      description:
        "Calça pantalona de cintura alta com ótimo caimento e visual refinado.",
      sku: "CRI-CAL-005",
      imageUrl: "/products/calca-pantalona-elegance.svg",
      price: 149.9,
      compareAtPrice: 179.9,
      stock: 7,
      featured: false,
      active: true,
      sizeOptions: ["38", "40", "42", "44"],
      categorySlug: "calcas",
    },
    {
      slug: "vestido-festa-brilho",
      name: "Vestido Festa Brilho",
      description:
        "Vestido para ocasiões especiais com brilho sutil e recorte elegante.",
      sku: "CRI-FES-006",
      imageUrl: "/products/vestido-festa-brilho.svg",
      price: 319.9,
      compareAtPrice: 369.9,
      stock: 2,
      featured: true,
      active: true,
      sizeOptions: ["M", "G"],
      categorySlug: "moda-festa",
    },
  ];

  for (const product of products) {
    const category = categoryBySlug[product.categorySlug];

    await prisma.product.upsert({
      where: { slug: product.slug },
      update: {
        name: product.name,
        description: product.description,
        sku: product.sku,
        imageUrl: product.imageUrl,
        price: product.price,
        compareAtPrice: product.compareAtPrice,
        stock: product.stock,
        featured: product.featured,
        active: product.active,
        sizeOptions: product.sizeOptions,
        categoryId: category.id,
      },
      create: {
        name: product.name,
        slug: product.slug,
        description: product.description,
        sku: product.sku,
        imageUrl: product.imageUrl,
        price: product.price,
        compareAtPrice: product.compareAtPrice,
        stock: product.stock,
        featured: product.featured,
        active: product.active,
        sizeOptions: product.sizeOptions,
        categoryId: category.id,
      },
    });
  }
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (error) => {
    console.error(error);
    await prisma.$disconnect();
    process.exit(1);
  });
