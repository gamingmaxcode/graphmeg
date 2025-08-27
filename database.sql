-- Database schema for Graphmeg Store - MySQL Version
-- This file contains the complete database structure for MySQL

-- Create database
CREATE DATABASE IF NOT EXISTS graphmeg_store CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE graphmeg_store;

-- Create categories table
CREATE TABLE IF NOT EXISTS categories (
    id VARCHAR(36) PRIMARY KEY DEFAULT (UUID()),
    name TEXT NOT NULL,
    slug TEXT NOT NULL UNIQUE,
    description TEXT,
    is_active BOOLEAN DEFAULT true,
    sort_order INT DEFAULT 0,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Create products table
CREATE TABLE IF NOT EXISTS products (
    id VARCHAR(36) PRIMARY KEY DEFAULT (UUID()),
    name TEXT NOT NULL,
    description TEXT NOT NULL,
    price INT NOT NULL, -- price in cents
    sale_price INT, -- sale price in cents
    category TEXT NOT NULL,
    images TEXT NOT NULL, -- JSON string for images array
    is_new BOOLEAN DEFAULT true,
    is_active BOOLEAN DEFAULT true,
    whatsapp_number TEXT,
    shopee_link TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Create flash_sales table
CREATE TABLE IF NOT EXISTS flash_sales (
    id VARCHAR(36) PRIMARY KEY DEFAULT (UUID()),
    product_id VARCHAR(36) NOT NULL,
    discount_percentage INT NOT NULL,
    end_date TIMESTAMP NOT NULL,
    is_active BOOLEAN DEFAULT true,
    FOREIGN KEY (product_id) REFERENCES products(id) ON DELETE CASCADE
);

-- Create settings table
CREATE TABLE IF NOT EXISTS settings (
    id VARCHAR(36) PRIMARY KEY DEFAULT (UUID()),
    `key` TEXT NOT NULL UNIQUE,
    value TEXT NOT NULL
);

-- Insert default categories
INSERT INTO categories (name, slug, description, sort_order) VALUES
('Jasa Desain Grafis', 'design', 'Layanan desain grafis profesional untuk kebutuhan bisnis Anda', 1),
('Jasa Percetakan', 'printing', 'Layanan percetakan berkualitas tinggi untuk materi promosi bisnis', 2),
('Template Design', 'templates', 'Template desain siap pakai untuk berbagai kebutuhan', 3),
('Branding Package', 'branding', 'Paket lengkap branding untuk identitas bisnis Anda', 4),
('Digital Marketing', 'digital-marketing', 'Layanan pemasaran digital untuk meningkatkan visibilitas online', 5)
ON DUPLICATE KEY UPDATE name=VALUES(name);

-- Insert sample products
INSERT INTO products (name, description, price, category, images, whatsapp_number) VALUES
('Logo Design Professional', 'Desain logo profesional untuk bisnis Anda dengan revisi unlimited', 15000, 'Jasa Desain Grafis', '["logo1.jpg", "logo2.jpg"]', '6281234567890'),
('Business Card Design', 'Desain kartu nama elegan dan profesional', 5000, 'Jasa Desain Grafis', '["card1.jpg", "card2.jpg"]', '6281234567890'),
('Flyer A4 Design', 'Desain flyer A4 untuk promosi bisnis Anda', 7500, 'Jasa Desain Grafis', '["flyer1.jpg", "flyer2.jpg"]', '6281234567890')
ON DUPLICATE KEY UPDATE name=VALUES(name);

-- Insert default settings
INSERT INTO settings (`key`, value) VALUES
('site_title', 'Graphmeg Store'),
('site_description', 'Toko online untuk jasa desain grafis dan percetakan'),
('contact_whatsapp', '6281234567890'),
('contact_email', 'info@graphmeg.com'),
('business_hours', 'Senin - Jumat: 09:00 - 17:00'),
('currency', 'IDR'),
('tax_rate', '11')
ON DUPLICATE KEY UPDATE value=VALUES(value);

-- Create indexes for better performance
CREATE INDEX idx_products_category ON products(category(50));
CREATE INDEX idx_products_active ON products(is_active);
CREATE INDEX idx_categories_slug ON categories(slug(50));
CREATE INDEX idx_flash_sales_product ON flash_sales(product_id);
CREATE INDEX idx_flash_sales_active ON flash_sales(is_active);
CREATE INDEX idx_settings_key ON settings(`key`(50));