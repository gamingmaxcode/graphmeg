import { sql } from "drizzle-orm";
import { sqliteTable, text, integer } from "drizzle-orm/sqlite-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const products = sqliteTable("products", {
  id: text("id").primaryKey().default(sql`(lower(hex(randomblob(16))))`),
  name: text("name").notNull(),
  description: text("description").notNull(),
  price: integer("price").notNull(), // price in cents
  salePrice: integer("sale_price"), // sale price in cents
  category: text("category").notNull(),
  images: text("images").notNull(), // JSON string
  isNew: integer("is_new", { mode: 'boolean' }).default(true),
  isActive: integer("is_active", { mode: 'boolean' }).default(true),
  whatsappNumber: text("whatsapp_number"),
  shopeeLink: text("shopee_link"),
  createdAt: integer("created_at", { mode: 'timestamp' }).default(sql`(unixepoch())`),
});

export const flashSales = sqliteTable("flash_sales", {
  id: text("id").primaryKey().default(sql`(lower(hex(randomblob(16))))`),
  productId: text("product_id").notNull().references(() => products.id),
  discountPercentage: integer("discount_percentage").notNull(),
  endDate: integer("end_date", { mode: 'timestamp' }).notNull(),
  isActive: integer("is_active", { mode: 'boolean' }).default(true),
});

export const settings = sqliteTable("settings", {
  id: text("id").primaryKey().default(sql`(lower(hex(randomblob(16))))`),
  key: text("key").notNull().unique(),
  value: text("value").notNull(),
});

export const categories = sqliteTable("categories", {
  id: text("id").primaryKey().default(sql`(lower(hex(randomblob(16))))`),
  name: text("name").notNull(),
  slug: text("slug").notNull().unique(),
  description: text("description"),
  isActive: integer("is_active", { mode: 'boolean' }).default(true),
  sortOrder: integer("sort_order").default(0),
  createdAt: integer("created_at", { mode: 'timestamp' }).default(sql`(unixepoch())`),
});

export const insertProductSchema = createInsertSchema(products).omit({
  id: true,
  createdAt: true,
});

export const insertFlashSaleSchema = createInsertSchema(flashSales).omit({
  id: true,
});

export const insertSettingSchema = createInsertSchema(settings).omit({
  id: true,
});

export const insertCategorySchema = createInsertSchema(categories).omit({
  id: true,
  createdAt: true,
});

export type InsertProduct = z.infer<typeof insertProductSchema>;
export type Product = typeof products.$inferSelect;
export type InsertFlashSale = z.infer<typeof insertFlashSaleSchema>;
export type FlashSale = typeof flashSales.$inferSelect;
export type InsertSetting = z.infer<typeof insertSettingSchema>;
export type Setting = typeof settings.$inferSelect;
export type InsertCategory = z.infer<typeof insertCategorySchema>;
export type Category = typeof categories.$inferSelect;
