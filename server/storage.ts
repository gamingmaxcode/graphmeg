import {
  products,
  flashSales,
  settings,
  categories,
  type Product,
  type InsertProduct,
  type FlashSale,
  type InsertFlashSale,
  type Setting,
  type InsertSetting,
  type Category,
  type InsertCategory,
} from "@shared/schema";
import { db } from "./db";
import { eq, and, gt, asc } from "drizzle-orm";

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
  
  // Category operations
  getCategories(): Promise<Category[]>;
  getCategory(id: string): Promise<Category | undefined>;
  createCategory(category: InsertCategory): Promise<Category>;
  updateCategory(id: string, category: Partial<InsertCategory>): Promise<Category | undefined>;
  deleteCategory(id: string): Promise<boolean>;
}

export class DatabaseStorage implements IStorage {
  // Product operations
  async getProducts(): Promise<Product[]> {
    return await db.select().from(products).where(eq(products.isActive, true));
  }

  async getProduct(id: string): Promise<Product | undefined> {
    const [product] = await db.select().from(products).where(eq(products.id, id));
    return product || undefined;
  }

  async getProductsByCategory(category: string): Promise<Product[]> {
    if (category === "all") {
      return await db.select().from(products).where(eq(products.isActive, true));
    }
    return await db.select().from(products).where(
      and(eq(products.isActive, true), eq(products.category, category))
    );
  }

  async createProduct(insertProduct: InsertProduct): Promise<Product> {
    const [product] = await db
      .insert(products)
      .values(insertProduct)
      .returning();
    return product;
  }

  async updateProduct(id: string, updateData: Partial<InsertProduct>): Promise<Product | undefined> {
    const [updated] = await db
      .update(products)
      .set(updateData)
      .where(eq(products.id, id))
      .returning();
    return updated || undefined;
  }

  async deleteProduct(id: string): Promise<boolean> {
    const result = await db.delete(products).where(eq(products.id, id));
    return (result.rowCount ?? 0) > 0;
  }

  // Flash sale operations
  async getFlashSales(): Promise<FlashSale[]> {
    return await db.select().from(flashSales);
  }

  async getActiveFlashSales(): Promise<FlashSale[]> {
    const now = new Date();
    return await db.select().from(flashSales).where(
      and(eq(flashSales.isActive, true), gt(flashSales.endDate, now))
    );
  }

  async createFlashSale(insertFlashSale: InsertFlashSale): Promise<FlashSale> {
    const [flashSale] = await db
      .insert(flashSales)
      .values(insertFlashSale)
      .returning();
    return flashSale;
  }

  async updateFlashSale(id: string, updateData: Partial<InsertFlashSale>): Promise<FlashSale | undefined> {
    const [updated] = await db
      .update(flashSales)
      .set(updateData)
      .where(eq(flashSales.id, id))
      .returning();
    return updated || undefined;
  }

  async deleteFlashSale(id: string): Promise<boolean> {
    const result = await db.delete(flashSales).where(eq(flashSales.id, id));
    return (result.rowCount ?? 0) > 0;
  }

  // Settings operations
  async getSetting(key: string): Promise<Setting | undefined> {
    const [setting] = await db.select().from(settings).where(eq(settings.key, key));
    return setting || undefined;
  }

  async setSetting(insertSetting: InsertSetting): Promise<Setting> {
    const [setting] = await db
      .insert(settings)
      .values(insertSetting)
      .onConflictDoUpdate({
        target: settings.key,
        set: { value: insertSetting.value },
      })
      .returning();
    return setting;
  }

  async getSettings(): Promise<Setting[]> {
    return await db.select().from(settings);
  }

  // Category operations
  async getCategories(): Promise<Category[]> {
    return await db.select().from(categories).where(eq(categories.isActive, true)).orderBy(asc(categories.sortOrder));
  }

  async getCategory(id: string): Promise<Category | undefined> {
    const [category] = await db.select().from(categories).where(eq(categories.id, id));
    return category || undefined;
  }

  async createCategory(insertCategory: InsertCategory): Promise<Category> {
    const [category] = await db
      .insert(categories)
      .values(insertCategory)
      .returning();
    return category;
  }

  async updateCategory(id: string, updateData: Partial<InsertCategory>): Promise<Category | undefined> {
    const [updated] = await db
      .update(categories)
      .set(updateData)
      .where(eq(categories.id, id))
      .returning();
    return updated || undefined;
  }

  async deleteCategory(id: string): Promise<boolean> {
    const result = await db.delete(categories).where(eq(categories.id, id));
    return (result.rowCount ?? 0) > 0;
  }
}

export const storage = new DatabaseStorage();
