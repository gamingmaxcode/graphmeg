import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertProductSchema, insertFlashSaleSchema, insertSettingSchema } from "@shared/schema";

export async function registerRoutes(app: Express): Promise<Server> {
  // Product routes
  app.get("/api/products", async (req, res) => {
    try {
      const { category } = req.query;
      let products;
      
      if (category && category !== "all") {
        products = await storage.getProductsByCategory(category as string);
      } else {
        products = await storage.getProducts();
      }
      
      res.json(products);
    } catch (error) {
      console.error("Error fetching products:", error);
      res.status(500).json({ message: "Failed to fetch products" });
    }
  });

  app.get("/api/products/:id", async (req, res) => {
    try {
      const product = await storage.getProduct(req.params.id);
      if (!product) {
        return res.status(404).json({ message: "Product not found" });
      }
      res.json(product);
    } catch (error) {
      console.error("Error fetching product:", error);
      res.status(500).json({ message: "Failed to fetch product" });
    }
  });

  app.post("/api/products", async (req, res) => {
    try {
      const validatedData = insertProductSchema.parse(req.body);
      const product = await storage.createProduct(validatedData);
      res.status(201).json(product);
    } catch (error) {
      console.error("Error creating product:", error);
      res.status(400).json({ message: "Invalid product data" });
    }
  });

  app.put("/api/products/:id", async (req, res) => {
    try {
      const validatedData = insertProductSchema.partial().parse(req.body);
      const product = await storage.updateProduct(req.params.id, validatedData);
      if (!product) {
        return res.status(404).json({ message: "Product not found" });
      }
      res.json(product);
    } catch (error) {
      console.error("Error updating product:", error);
      res.status(400).json({ message: "Invalid product data" });
    }
  });

  app.delete("/api/products/:id", async (req, res) => {
    try {
      const deleted = await storage.deleteProduct(req.params.id);
      if (!deleted) {
        return res.status(404).json({ message: "Product not found" });
      }
      res.status(204).send();
    } catch (error) {
      console.error("Error deleting product:", error);
      res.status(500).json({ message: "Failed to delete product" });
    }
  });

  // Flash sale routes
  app.get("/api/flash-sales", async (req, res) => {
    try {
      const flashSales = await storage.getActiveFlashSales();
      
      // Get full product data for each flash sale
      const flashSalesWithProducts = await Promise.all(
        flashSales.map(async (flashSale) => {
          const product = await storage.getProduct(flashSale.productId);
          return {
            ...flashSale,
            product,
          };
        })
      );
      
      res.json(flashSalesWithProducts.filter(fs => fs.product));
    } catch (error) {
      console.error("Error fetching flash sales:", error);
      res.status(500).json({ message: "Failed to fetch flash sales" });
    }
  });

  app.post("/api/flash-sales", async (req, res) => {
    try {
      const validatedData = insertFlashSaleSchema.parse(req.body);
      const flashSale = await storage.createFlashSale(validatedData);
      res.status(201).json(flashSale);
    } catch (error) {
      console.error("Error creating flash sale:", error);
      res.status(400).json({ message: "Invalid flash sale data" });
    }
  });

  app.put("/api/flash-sales/:id", async (req, res) => {
    try {
      const validatedData = insertFlashSaleSchema.partial().parse(req.body);
      const flashSale = await storage.updateFlashSale(req.params.id, validatedData);
      if (!flashSale) {
        return res.status(404).json({ message: "Flash sale not found" });
      }
      res.json(flashSale);
    } catch (error) {
      console.error("Error updating flash sale:", error);
      res.status(400).json({ message: "Invalid flash sale data" });
    }
  });

  app.delete("/api/flash-sales/:id", async (req, res) => {
    try {
      const deleted = await storage.deleteFlashSale(req.params.id);
      if (!deleted) {
        return res.status(404).json({ message: "Flash sale not found" });
      }
      res.status(204).send();
    } catch (error) {
      console.error("Error deleting flash sale:", error);
      res.status(500).json({ message: "Failed to delete flash sale" });
    }
  });

  // Settings routes
  app.get("/api/settings", async (req, res) => {
    try {
      const settings = await storage.getSettings();
      res.json(settings);
    } catch (error) {
      console.error("Error fetching settings:", error);
      res.status(500).json({ message: "Failed to fetch settings" });
    }
  });

  app.get("/api/settings/:key", async (req, res) => {
    try {
      const setting = await storage.getSetting(req.params.key);
      if (!setting) {
        return res.status(404).json({ message: "Setting not found" });
      }
      res.json(setting);
    } catch (error) {
      console.error("Error fetching setting:", error);
      res.status(500).json({ message: "Failed to fetch setting" });
    }
  });

  app.put("/api/settings/:key", async (req, res) => {
    try {
      const validatedData = insertSettingSchema.parse({
        key: req.params.key,
        value: req.body.value,
      });
      const setting = await storage.setSetting(validatedData);
      res.json(setting);
    } catch (error) {
      console.error("Error updating setting:", error);
      res.status(400).json({ message: "Invalid setting data" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
