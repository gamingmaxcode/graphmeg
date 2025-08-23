-- Graphmeg Database Schema
-- PostgreSQL Database untuk Aplikasi E-commerce Graphmeg

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Table: products
CREATE TABLE IF NOT EXISTS products (
    id VARCHAR PRIMARY KEY DEFAULT gen_random_uuid(),
    name TEXT NOT NULL,
    description TEXT NOT NULL,
    price INTEGER NOT NULL, -- harga dalam rupiah (integer)
    sale_price INTEGER, -- harga sale dalam rupiah (integer)
    category TEXT NOT NULL,
    images TEXT[] NOT NULL, -- array untuk multiple images
    is_new BOOLEAN DEFAULT true,
    is_active BOOLEAN DEFAULT true,
    whatsapp_number TEXT,
    shopee_link TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Table: flash_sales
CREATE TABLE IF NOT EXISTS flash_sales (
    id VARCHAR PRIMARY KEY DEFAULT gen_random_uuid(),
    product_id VARCHAR NOT NULL REFERENCES products(id) ON DELETE CASCADE,
    discount_percentage INTEGER NOT NULL,
    end_date TIMESTAMP NOT NULL,
    is_active BOOLEAN DEFAULT true
);

-- Table: settings
CREATE TABLE IF NOT EXISTS settings (
    id VARCHAR PRIMARY KEY DEFAULT gen_random_uuid(),
    key TEXT NOT NULL UNIQUE,
    value TEXT NOT NULL
);

-- Table: sessions (untuk auth session jika menggunakan Replit Auth)
CREATE TABLE IF NOT EXISTS sessions (
    sid VARCHAR PRIMARY KEY,
    sess JSONB NOT NULL,
    expire TIMESTAMP NOT NULL
);

-- Create indexes untuk performance
CREATE INDEX IF NOT EXISTS idx_products_category ON products(category);
CREATE INDEX IF NOT EXISTS idx_products_is_active ON products(is_active);
CREATE INDEX IF NOT EXISTS idx_flash_sales_product_id ON flash_sales(product_id);
CREATE INDEX IF NOT EXISTS idx_flash_sales_end_date ON flash_sales(end_date);
CREATE INDEX IF NOT EXISTS idx_flash_sales_is_active ON flash_sales(is_active);
CREATE INDEX IF NOT EXISTS idx_settings_key ON settings(key);
CREATE INDEX IF NOT EXISTS idx_sessions_expire ON sessions(expire);

-- Insert data sample (opsional - bisa dihapus jika tidak diperlukan)
INSERT INTO products (name, description, price, sale_price, category, images, is_new, is_active, whatsapp_number, shopee_link) VALUES
('Desain Logo Profesional', 'Menciptakan identitas brand yang kuat dengan desain logo yang memorable dan profesional. Termasuk 3 konsep desain dan revisi unlimited.', 750000, NULL, 'design', ARRAY['https://images.unsplash.com/photo-1626785774573-4b799315345d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=800', 'https://images.unsplash.com/photo-1611224923853-80b023f02d71?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=800'], true, true, '6281347777683', 'https://shopee.co.id/graphmeg.co'),
('Cetak Brosur A4', 'Cetak brosur berkualitas tinggi dengan kertas premium 230gsm. Minimal order 100 lembar, warna full color.', 350000, NULL, 'printing', ARRAY['https://images.unsplash.com/photo-1586953208448-b95a79798f07?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=800'], true, true, '6281347777683', 'https://shopee.co.id/graphmeg.co'),
('Desain Poster Event', 'Desain poster yang eye-catching untuk event, konser, atau promosi bisnis Anda. Siap cetak dalam berbagai ukuran.', 450000, NULL, 'design', ARRAY['https://images.unsplash.com/photo-1611224923853-80b023f02d71?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=800'], true, true, '6281347777683', 'https://shopee.co.id/graphmeg.co'),
('Cetak Banner Outdoor', 'Cetak banner outdoor tahan cuaca dengan bahan flexi premium. Ukuran custom sesuai kebutuhan, cocok untuk promosi bisnis.', 125000, NULL, 'printing', ARRAY['https://images.unsplash.com/photo-1581833971358-2c8b550f87b3?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=800'], true, true, '6281347777683', 'https://shopee.co.id/graphmeg.co'),
('Paket Branding Lengkap', 'Paket lengkap untuk membangun identitas brand bisnis Anda. Termasuk logo, kartu nama, kop surat, dan brand guideline.', 2500000, NULL, 'design', ARRAY['https://images.unsplash.com/photo-1626785774573-4b799315345d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=800'], true, true, '6281347777683', 'https://shopee.co.id/graphmeg.co'),
('Cetak Kartu Nama Premium', 'Kartu nama eksklusif dengan finishing premium. Pilihan kertas art paper, linen, atau laminasi doff. Minimal 1 box (100 pcs).', 150000, NULL, 'printing', ARRAY['https://images.unsplash.com/photo-1586953208448-b95a79798f07?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=800'], true, true, '6281347777683', 'https://shopee.co.id/graphmeg.co'),
('Desain Feed Instagram', 'Paket desain feed Instagram yang konsisten dan menarik untuk meningkatkan engagement followers Anda. 9 design template.', 650000, NULL, 'design', ARRAY['https://images.unsplash.com/photo-1611224923853-80b023f02d71?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=800'], true, true, '6281347777683', 'https://shopee.co.id/graphmeg.co'),
('Cetak Stiker Custom', 'Cetak stiker vinyl dengan cutting custom sesuai desain Anda. Waterproof dan tahan lama, cocok untuk branding atau dekorasi.', 75000, NULL, 'printing', ARRAY['https://images.unsplash.com/photo-1581833971358-2c8b550f87b3?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=800'], true, true, '6281347777683', 'https://shopee.co.id/graphmeg.co')
ON CONFLICT DO NOTHING;

-- Insert flash sale sample
INSERT INTO flash_sales (product_id, discount_percentage, end_date, is_active) 
SELECT id, 25, CURRENT_TIMESTAMP + INTERVAL '30 days', true 
FROM products 
WHERE name = 'Desain Logo Profesional'
ON CONFLICT DO NOTHING;

-- Insert settings
INSERT INTO settings (key, value) VALUES
('site_title', 'Graphmeg'),
('site_tagline', 'Make your ideas become true'),
('contact_whatsapp', '6281347777683'),
('contact_email', 'info@graphmeg.co'),
('instagram_url', 'https://instagram.com/graphmeg.co'),
('shopee_url', 'https://shopee.co.id/graphmeg.co')
ON CONFLICT (key) DO NOTHING;