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
    // Sample products
    const sampleProducts = [
      {
        name: "Kursi Minimalis",
        description: "Garis bersih, kenyamanan maksimal. Kursi yang dibuat dengan indah menggabungkan estetika modern dengan kenyamanan luar biasa.",
        price: 4485000, // Rp 4,485,000
        category: "home",
        images: [
          "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=800",
          "https://images.unsplash.com/photo-1586953208448-b95a79798f07?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=800",
        ],
        whatsappNumber: "+628123456789",
        shopeeLink: "https://shopee.co.id/kursi-minimalis",
      },
      {
        name: "Tas Kulit Premium",
        description: "Keahlian kulit premium dengan desain yang tak lekang oleh waktu.",
        price: 2385000, // Rp 2,385,000
        category: "accessories",
        images: [
          "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=800",
        ],
        whatsappNumber: "+628123456789",
        shopeeLink: "https://shopee.co.id/tas-kulit-premium",
      },
      {
        name: "Lampu Meja",
        description: "Desain geometris modern dengan pencahayaan hangat.",
        price: 1335000, // Rp 1,335,000
        category: "home",
        images: [
          "https://images.unsplash.com/photo-1513506003901-1e6a229e2d15?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=800",
        ],
        whatsappNumber: "+628123456789",
        shopeeLink: "https://shopee.co.id/lampu-meja",
      },
      {
        name: "Headphone Nirkabel",
        description: "Kualitas suara premium dengan desain minimalis.",
        price: 2985000, // Rp 2,985,000
        category: "tech",
        images: [
          "https://images.unsplash.com/photo-1484704849700-f032a568e944?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=800",
        ],
        whatsappNumber: "+628123456789",
        shopeeLink: "https://shopee.co.id/headphone-nirkabel",
      },
      {
        name: "Set Pot Tanaman",
        description: "Pot keramik modern untuk taman rumah Anda.",
        price: 675000, // Rp 675,000
        category: "home",
        images: [
          "https://images.unsplash.com/photo-1485955900006-10f4d324d411?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=800",
        ],
        whatsappNumber: "+628123456789",
        shopeeLink: "https://shopee.co.id/set-pot-tanaman",
      },
      {
        name: "Mug Kopi",
        description: "Teman pagi yang sempurna dengan desain bersih.",
        price: 375000, // Rp 375,000
        category: "home",
        images: [
          "https://images.unsplash.com/photo-1544787219-7f47ccb76574?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=800",
        ],
        whatsappNumber: "+628123456789",
        shopeeLink: "https://shopee.co.id/mug-kopi",
      },
      {
        name: "Dompet Kulit",
        description: "Ramping dan fungsional dengan bahan premium.",
        price: 1185000, // Rp 1,185,000
        category: "accessories",
        images: [
          "https://images.unsplash.com/photo-1627123424574-724758594e93?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=800",
        ],
        whatsappNumber: "+628123456789",
        shopeeLink: "https://shopee.co.id/dompet-kulit",
      },
      {
        name: "Smartphone",
        description: "Teknologi terkini dengan desain yang elegan.",
        price: 10485000, // Rp 10,485,000
        category: "tech",
        images: [
          "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=800",
        ],
        whatsappNumber: "+628123456789",
        shopeeLink: "https://shopee.co.id/smartphone",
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
