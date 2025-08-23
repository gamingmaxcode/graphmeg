-- Database schema for Graphmeg website
-- This file contains the complete database structure for cPanel hosting

-- Create categories table
CREATE TABLE IF NOT EXISTS categories (
    id VARCHAR PRIMARY KEY DEFAULT gen_random_uuid(),
    name TEXT NOT NULL,
    slug TEXT NOT NULL UNIQUE,
    description TEXT,
    is_active BOOLEAN DEFAULT true,
    sort_order INTEGER DEFAULT 0,
    created_at TIMESTAMP DEFAULT NOW()
);

-- Create products table
CREATE TABLE IF NOT EXISTS products (
    id VARCHAR PRIMARY KEY DEFAULT gen_random_uuid(),
    name TEXT NOT NULL,
    description TEXT NOT NULL,
    price INTEGER NOT NULL, -- price in cents
    sale_price INTEGER, -- sale price in cents
    category TEXT NOT NULL,
    images TEXT[] NOT NULL,
    is_new BOOLEAN DEFAULT true,
    is_active BOOLEAN DEFAULT true,
    whatsapp_number TEXT,
    shopee_link TEXT,
    created_at TIMESTAMP DEFAULT NOW()
);

-- Create flash_sales table
CREATE TABLE IF NOT EXISTS flash_sales (
    id VARCHAR PRIMARY KEY DEFAULT gen_random_uuid(),
    product_id VARCHAR NOT NULL REFERENCES products(id),
    discount_percentage INTEGER NOT NULL,
    end_date TIMESTAMP NOT NULL,
    is_active BOOLEAN DEFAULT true
);

-- Create settings table
CREATE TABLE IF NOT EXISTS settings (
    id VARCHAR PRIMARY KEY DEFAULT gen_random_uuid(),
    key TEXT NOT NULL UNIQUE,
    value TEXT NOT NULL
);

-- Insert default categories
INSERT INTO categories (name, slug, description, sort_order) VALUES
('Jasa Desain Grafis', 'design', 'Layanan desain grafis profesional untuk kebutuhan bisnis Anda', 1),
('Jasa Percetakan', 'printing', 'Layanan percetakan berkualitas tinggi untuk materi promosi bisnis', 2),
('Jasa Branding', 'branding', 'Layanan branding lengkap untuk identitas bisnis yang kuat', 3),
('Digital Marketing', 'digital-marketing', 'Layanan pemasaran digital untuk meningkatkan reach bisnis online', 4)
ON CONFLICT (slug) DO NOTHING;

-- Insert sample products
INSERT INTO products (name, description, price, category, images, whatsapp_number, shopee_link) VALUES
('Desain Logo Profesional', 'Desain logo unik dan profesional untuk brand Anda dengan revisi unlimited hingga puas', 15000000, 'design', ARRAY['/placeholder-logo.jpg'], '+6281347777683', 'https://shopee.co.id/graphmeg'),
('Desain Poster Event', 'Desain poster menarik untuk event, promosi, atau pengumuman dengan kualitas print-ready', 7500000, 'design', ARRAY['/placeholder-poster.jpg'], '+6281347777683', 'https://shopee.co.id/graphmeg'),
('Cetak Banner Outdoor', 'Cetak banner outdoor berkualitas tinggi tahan cuaca untuk promosi bisnis Anda', 12000000, 'printing', ARRAY['/placeholder-banner.jpg'], '+6281347777683', 'https://shopee.co.id/graphmeg'),
('Cetak Brosur Premium', 'Cetak brosur dengan bahan premium, finishing glossy/doff, cocok untuk promosi produk', 5000000, 'printing', ARRAY['/placeholder-brochure.jpg'], '+6281347777683', 'https://shopee.co.id/graphmeg'),
('Paket Branding Lengkap', 'Paket lengkap branding bisnis meliputi logo, kartu nama, kop surat, dan brand guideline', 50000000, 'branding', ARRAY['/placeholder-branding.jpg'], '+6281347777683', 'https://shopee.co.id/graphmeg'),
('Manajemen Media Sosial', 'Layanan manajemen konten media sosial bulanan untuk Instagram, Facebook, dan TikTok', 300000000, 'digital-marketing', ARRAY['/placeholder-social.jpg'], '+6281347777683', 'https://shopee.co.id/graphmeg')
ON CONFLICT (id) DO NOTHING;

-- Insert sample flash sale
INSERT INTO flash_sales (product_id, discount_percentage, end_date) 
SELECT id, 20, NOW() + INTERVAL '7 days' 
FROM products 
WHERE name = 'Desain Logo Profesional' 
AND NOT EXISTS (SELECT 1 FROM flash_sales WHERE product_id = products.id);

-- Create indexes for better performance
CREATE INDEX IF NOT EXISTS idx_products_category ON products(category);
CREATE INDEX IF NOT EXISTS idx_products_active ON products(is_active);
CREATE INDEX IF NOT EXISTS idx_categories_active ON categories(is_active);
CREATE INDEX IF NOT EXISTS idx_categories_sort ON categories(sort_order);
CREATE INDEX IF NOT EXISTS idx_flash_sales_active ON flash_sales(is_active);
CREATE INDEX IF NOT EXISTS idx_flash_sales_end_date ON flash_sales(end_date);

-- Add comments for documentation
COMMENT ON TABLE categories IS 'Product categories managed by admin';
COMMENT ON TABLE products IS 'Main products/services offered by Graphmeg';
COMMENT ON TABLE flash_sales IS 'Time-limited promotional sales';
COMMENT ON TABLE settings IS 'Application configuration settings';

COMMENT ON COLUMN products.price IS 'Price in Indonesian Rupiah cents (100 = Rp 1)';
COMMENT ON COLUMN products.sale_price IS 'Discounted price in Indonesian Rupiah cents';
COMMENT ON COLUMN products.images IS 'Array of image URLs or paths';
COMMENT ON COLUMN categories.slug IS 'URL-friendly identifier for categories';
COMMENT ON COLUMN categories.sort_order IS 'Display order (lower numbers appear first)';

-- Grant necessary permissions (adjust as needed for your hosting environment)
-- GRANT ALL PRIVILEGES ON ALL TABLES IN SCHEMA public TO your_database_user;
-- GRANT ALL PRIVILEGES ON ALL SEQUENCES IN SCHEMA public TO your_database_user;