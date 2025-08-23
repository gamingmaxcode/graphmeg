import {
  products,
  flashSales,
  settings,
  type Product,
  type InsertProduct,
  type FlashSale,
  type InsertFlashSale,
  type Setting,
  type InsertSetting,
} from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  // Product operations
  getProducts(): Promise<Product[]>;
  getProduct(id: string): Promise<Product | undefined>;
  getProductsByCategory(category: string): Promise<Product[]>;
  createProduct(product: InsertProduct): Promise<Product>;
  updateProduct(id: string, product: Partial<InsertProduct>): Promise<Product | undefined>;
  deleteProduct(id: string): Promise<boolean>;
  
  // Flash sale operations
  getFlashSales(): Promise<FlashSale[]>;
  getActiveFlashSales(): Promise<FlashSale[]>;
  createFlashSale(flashSale: InsertFlashSale): Promise<FlashSale>;
  updateFlashSale(id: string, flashSale: Partial<InsertFlashSale>): Promise<FlashSale | undefined>;
  deleteFlashSale(id: string): Promise<boolean>;
  
  // Settings operations
  getSetting(key: string): Promise<Setting | undefined>;
  setSetting(setting: InsertSetting): Promise<Setting>;
  getSettings(): Promise<Setting[]>;
}

export class MemStorage implements IStorage {
  private products: Map<string, Product>;
  private flashSales: Map<string, FlashSale>;
  private settings: Map<string, Setting>;

  constructor() {
    this.products = new Map();
    this.flashSales = new Map();
    this.settings = new Map();
    
    // Initialize with sample data
    this.initializeSampleData();
  }

  private async initializeSampleData() {
    // Sample services
    const sampleProducts = [
      {
        name: "Desain Logo Profesional",
        description: "Menciptakan identitas brand yang kuat dengan desain logo yang memorable dan profesional. Termasuk 3 konsep desain dan revisi unlimited.",
        price: 750000, // Rp 750,000
        category: "design",
        images: [
          "https://images.unsplash.com/photo-1626785774573-4b799315345d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=800",
          "https://images.unsplash.com/photo-1611224923853-80b023f02d71?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=800",
        ],
        whatsappNumber: "+628123456789",
        shopeeLink: "https://shopee.co.id/desain-logo-profesional",
      },
      {
        name: "Cetak Brosur A4",
        description: "Cetak brosur berkualitas tinggi dengan kertas premium 230gsm. Minimal order 100 lembar, warna full color.",
        price: 350000, // Rp 350,000
        category: "printing",
        images: [
          "https://images.unsplash.com/photo-1586953208448-b95a79798f07?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=800",
        ],
        whatsappNumber: "+628123456789",
        shopeeLink: "https://shopee.co.id/cetak-brosur-a4",
      },
      {
        name: "Desain Poster Event",
        description: "Desain poster yang eye-catching untuk event, konser, atau promosi bisnis Anda. Siap cetak dalam berbagai ukuran.",
        price: 450000, // Rp 450,000
        category: "design",
        images: [
          "https://images.unsplash.com/photo-1611224923853-80b023f02d71?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=800",
        ],
        whatsappNumber: "+628123456789",
        shopeeLink: "https://shopee.co.id/desain-poster-event",
      },
      {
        name: "Cetak Banner Outdoor",
        description: "Cetak banner outdoor tahan cuaca dengan bahan flexi premium. Ukuran custom sesuai kebutuhan, cocok untuk promosi bisnis.",
        price: 125000, // Rp 125,000 per m²
        category: "printing",
        images: [
          "https://images.unsplash.com/photo-1581833971358-2c8b550f87b3?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=800",
        ],
        whatsappNumber: "+628123456789",
        shopeeLink: "https://shopee.co.id/cetak-banner-outdoor",
      },
      {
        name: "Paket Branding Lengkap",
        description: "Paket lengkap untuk membangun identitas brand bisnis Anda. Termasuk logo, kartu nama, kop surat, dan brand guideline.",
        price: 2500000, // Rp 2,500,000
        category: "design",
        images: [
          "https://images.unsplash.com/photo-1626785774573-4b799315345d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=800",
        ],
        whatsappNumber: "+628123456789",
        shopeeLink: "https://shopee.co.id/paket-branding-lengkap",
      },
      {
        name: "Cetak Kartu Nama Premium",
        description: "Kartu nama eksklusif dengan finishing premium. Pilihan kertas art paper, linen, atau laminasi doff. Minimal 1 box (100 pcs).",
        price: 150000, // Rp 150,000
        category: "printing",
        images: [
          "https://images.unsplash.com/photo-1586953208448-b95a79798f07?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=800",
        ],
        whatsappNumber: "+628123456789",
        shopeeLink: "https://shopee.co.id/cetak-kartu-nama-premium",
      },
      {
        name: "Desain Feed Instagram",
        description: "Paket desain feed Instagram yang konsisten dan menarik untuk meningkatkan engagement followers Anda. 9 design template.",
        price: 650000, // Rp 650,000
        category: "design",
        images: [
          "https://images.unsplash.com/photo-1611224923853-80b023f02d71?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=800",
        ],
        whatsappNumber: "+628123456789",
        shopeeLink: "https://shopee.co.id/desain-feed-instagram",
      },
      {
        name: "Cetak Stiker Custom",
        description: "Cetak stiker vinyl dengan cutting custom sesuai desain Anda. Waterproof dan tahan lama, cocok untuk branding atau dekorasi.",
        price: 75000, // Rp 75,000 per 10 pcs
        category: "printing",
        images: [
          "https://images.unsplash.com/photo-1581833971358-2c8b550f87b3?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=800",
        ],
        whatsappNumber: "+628123456789",
        shopeeLink: "https://shopee.co.id/cetak-stiker-custom",
      },
    ];

    for (const productData of sampleProducts) {
      await this.createProduct(productData);
    }

    // Sample flash sales
    const now = new Date();
    const flashSaleEnd = new Date(now.getTime() + 24 * 60 * 60 * 1000); // 24 hours from now
    
    const firstProduct = Array.from(this.products.values())[0];
    if (firstProduct) {
      await this.createFlashSale({
        productId: firstProduct.id,
        discountPercentage: 50,
        endDate: flashSaleEnd,
      });
    }

    // Sample settings
    await this.setSetting({ key: "site_title", value: "Graphmeg" });
    await this.setSetting({ key: "site_tagline", value: "Make your ideas become true" });
    await this.setSetting({ key: "whatsapp_number", value: "+628123456789" });
    await this.setSetting({ key: "instagram_url", value: "https://instagram.com/graphmeg" });
    await this.setSetting({ key: "facebook_url", value: "https://facebook.com/graphmeg" });
    await this.setSetting({ key: "twitter_url", value: "https://twitter.com/graphmeg" });
  }

  // Product operations
  async getProducts(): Promise<Product[]> {
    return Array.from(this.products.values()).filter(p => p.isActive);
  }

  async getProduct(id: string): Promise<Product | undefined> {
    return this.products.get(id);
  }

  async getProductsByCategory(category: string): Promise<Product[]> {
    return Array.from(this.products.values()).filter(
      p => p.isActive && (category === "all" || p.category === category)
    );
  }

  async createProduct(insertProduct: InsertProduct): Promise<Product> {
    const id = randomUUID();
    const product: Product = {
      ...insertProduct,
      id,
      createdAt: new Date(),
      salePrice: insertProduct.salePrice ?? null,
      isNew: insertProduct.isNew ?? true,
      isActive: insertProduct.isActive ?? true,
      whatsappNumber: insertProduct.whatsappNumber ?? null,
      shopeeLink: insertProduct.shopeeLink ?? null,
    };
    this.products.set(id, product);
    return product;
  }

  async updateProduct(id: string, updateData: Partial<InsertProduct>): Promise<Product | undefined> {
    const existing = this.products.get(id);
    if (!existing) return undefined;

    const updated: Product = { ...existing, ...updateData };
    this.products.set(id, updated);
    return updated;
  }

  async deleteProduct(id: string): Promise<boolean> {
    return this.products.delete(id);
  }

  // Flash sale operations
  async getFlashSales(): Promise<FlashSale[]> {
    return Array.from(this.flashSales.values());
  }

  async getActiveFlashSales(): Promise<FlashSale[]> {
    const now = new Date();
    return Array.from(this.flashSales.values()).filter(
      fs => fs.isActive && fs.endDate > now
    );
  }

  async createFlashSale(insertFlashSale: InsertFlashSale): Promise<FlashSale> {
    const id = randomUUID();
    const flashSale: FlashSale = {
      ...insertFlashSale,
      id,
      isActive: insertFlashSale.isActive ?? true,
    };
    this.flashSales.set(id, flashSale);
    return flashSale;
  }

  async updateFlashSale(id: string, updateData: Partial<InsertFlashSale>): Promise<FlashSale | undefined> {
    const existing = this.flashSales.get(id);
    if (!existing) return undefined;

    const updated: FlashSale = { ...existing, ...updateData };
    this.flashSales.set(id, updated);
    return updated;
  }

  async deleteFlashSale(id: string): Promise<boolean> {
    return this.flashSales.delete(id);
  }

  // Settings operations
  async getSetting(key: string): Promise<Setting | undefined> {
    return this.settings.get(key);
  }

  async setSetting(insertSetting: InsertSetting): Promise<Setting> {
    const id = randomUUID();
    const setting: Setting = {
      ...insertSetting,
      id,
    };
    this.settings.set(insertSetting.key, setting);
    return setting;
  }

  async getSettings(): Promise<Setting[]> {
    return Array.from(this.settings.values());
  }
}

export const storage = new MemStorage();
