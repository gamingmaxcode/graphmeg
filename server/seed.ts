import { db } from "./db";
import { products, flashSales, settings, categories } from "@shared/schema";

async function seedDatabase() {
  console.log("Seeding database...");

  // Clear existing data
  await db.delete(flashSales);
  await db.delete(products);
  await db.delete(categories);
  await db.delete(settings);
  console.log("Cleared existing data");

  // Sample categories
  const sampleCategories = [
    {
      name: "Design",
      slug: "design",
      description: "Layanan desain grafis profesional"
    },
    {
      name: "Printing",
      slug: "printing",
      description: "Layanan cetak berkualitas tinggi"
    }
  ];

  // Insert categories
  const insertedCategories = await db.insert(categories).values(sampleCategories).returning();
  console.log(`Inserted ${insertedCategories.length} categories`);

  // Sample services
  const sampleProducts = [
    {
      name: "Desain Logo Profesional",
      description: "Menciptakan identitas brand yang kuat dengan desain logo yang memorable dan profesional. Termasuk 3 konsep desain dan revisi unlimited.",
      price: 750000, // Rp 750,000
      category: "design",
      images: JSON.stringify([
        "https://images.unsplash.com/photo-1626785774573-4b799315345d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=800",
        "https://images.unsplash.com/photo-1611224923853-80b023f02d71?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=800",
      ]),
      whatsappNumber: "6281347777683",
      shopeeLink: "https://shopee.co.id/graphmeg.co",
    },
    {
      name: "Cetak Brosur A4",
      description: "Cetak brosur berkualitas tinggi dengan kertas premium 230gsm. Minimal order 100 lembar, warna full color.",
      price: 350000, // Rp 350,000
      category: "printing",
      images: JSON.stringify([
        "https://images.unsplash.com/photo-1586953208448-b95a79798f07?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=800",
      ]),
      whatsappNumber: "6281347777683",
      shopeeLink: "https://shopee.co.id/graphmeg.co",
    },
    {
      name: "Desain Poster Event",
      description: "Desain poster yang eye-catching untuk event, konser, atau promosi bisnis Anda. Siap cetak dalam berbagai ukuran.",
      price: 450000, // Rp 450,000
      category: "design",
      images: JSON.stringify([
        "https://images.unsplash.com/photo-1611224923853-80b023f02d71?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=800",
      ]),
      whatsappNumber: "6281347777683",
      shopeeLink: "https://shopee.co.id/graphmeg.co",
    },
    {
      name: "Cetak Banner Outdoor",
      description: "Cetak banner outdoor tahan cuaca dengan bahan flexi premium. Ukuran custom sesuai kebutuhan, cocok untuk promosi bisnis.",
      price: 125000, // Rp 125,000 per m²
      category: "printing",
      images: JSON.stringify([
        "https://images.unsplash.com/photo-1581833971358-2c8b550f87b3?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=800",
      ]),
      whatsappNumber: "6281347777683",
      shopeeLink: "https://shopee.co.id/graphmeg.co",
    },
    {
      name: "Paket Branding Lengkap",
      description: "Paket lengkap untuk membangun identitas brand bisnis Anda. Termasuk logo, kartu nama, kop surat, dan brand guideline.",
      price: 2500000, // Rp 2,500,000
      category: "design",
      images: JSON.stringify([
        "https://images.unsplash.com/photo-1626785774573-4b799315345d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=800",
      ]),
      whatsappNumber: "6281347777683",
      shopeeLink: "https://shopee.co.id/graphmeg.co",
    },
    {
      name: "Cetak Kartu Nama Premium",
      description: "Kartu nama eksklusif dengan finishing premium. Pilihan kertas art paper, linen, atau laminasi doff. Minimal 1 box (100 pcs).",
      price: 150000, // Rp 150,000
      category: "printing",
      images: JSON.stringify([
        "https://images.unsplash.com/photo-1586953208448-b95a79798f07?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=800",
      ]),
      whatsappNumber: "6281347777683",
      shopeeLink: "https://shopee.co.id/graphmeg.co",
    },
    {
      name: "Desain Feed Instagram",
      description: "Paket desain feed Instagram yang konsisten dan menarik untuk meningkatkan engagement followers Anda. 9 design template.",
      price: 650000, // Rp 650,000
      category: "design",
      images: JSON.stringify([
        "https://images.unsplash.com/photo-1611224923853-80b023f02d71?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=800",
      ]),
      whatsappNumber: "6281347777683",
      shopeeLink: "https://shopee.co.id/graphmeg.co",
    },
    {
      name: "Cetak Stiker Custom",
      description: "Cetak stiker vinyl dengan cutting custom sesuai desain Anda. Waterproof dan tahan lama, cocok untuk branding atau dekorasi.",
      price: 75000, // Rp 75,000 per 10 pcs
      category: "printing",
      images: JSON.stringify([
        "https://images.unsplash.com/photo-1581833971358-2c8b550f87b3?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=800",
      ]),
      whatsappNumber: "6281347777683",
      shopeeLink: "https://shopee.co.id/graphmeg.co",
    },
  ];

  // Insert products
  const insertedProducts = await db.insert(products).values(sampleProducts).returning();
  console.log(`Inserted ${insertedProducts.length} products`);

  // Sample flash sales
  const now = new Date();
  const flashSaleEnd = new Date(now.getTime() + 24 * 60 * 60 * 1000); // 24 hours from now
  
  if (insertedProducts.length > 0) {
    const flashSaleData = {
      productId: insertedProducts[0].id,
      discountPercentage: 50,
      endDate: flashSaleEnd,
    };
    
    await db.insert(flashSales).values(flashSaleData);
    console.log("Inserted flash sale");
  }

  // Sample settings
  const settingsData = [
    { key: "site_title", value: "Graphmeg" },
    { key: "site_tagline", value: "Make your ideas become true" },
    { key: "whatsapp_number", value: "6281347777683" },
    { key: "instagram_url", value: "https://www.instagram.com/graphmeg.co?igsh=NGwwZXg4emxyeWgz&utm_source=qr" },
    { key: "shopee_url", value: "https://shopee.co.id/graphmeg.co" },
  ];

  await db.insert(settings).values(settingsData);
  console.log("Inserted settings");
  
  console.log("Database seeded successfully!");
  process.exit(0);
}

seedDatabase().catch((error) => {
  console.error("Error seeding database:", error);
  process.exit(1);
});