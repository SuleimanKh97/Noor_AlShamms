-- Noor Al-Shams Store Database Schema
-- This file contains all the SQL commands to create the database tables

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Create categories table
CREATE TABLE categories (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    name_arabic VARCHAR(255) NOT NULL,
    description TEXT,
    description_arabic TEXT,
    icon_url TEXT,
    is_active BOOLEAN DEFAULT true,
    is_featured BOOLEAN DEFAULT false,
    is_popular BOOLEAN DEFAULT false,
    parent_category_id UUID REFERENCES categories(id),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create brands table
CREATE TABLE brands (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    name_arabic VARCHAR(255) NOT NULL,
    description TEXT,
    description_arabic TEXT,
    logo_url TEXT,
    website_url TEXT,
    is_active BOOLEAN DEFAULT true,
    is_featured BOOLEAN DEFAULT false,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create suppliers table
CREATE TABLE suppliers (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    name_arabic VARCHAR(255) NOT NULL,
    contact_person VARCHAR(255),
    phone VARCHAR(50),
    email VARCHAR(255),
    address TEXT,
    is_active BOOLEAN DEFAULT true,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create products table
CREATE TABLE products (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    name_arabic VARCHAR(255) NOT NULL,
    description TEXT,
    description_arabic TEXT,
    price DECIMAL(10,2) NOT NULL,
    cost_price DECIMAL(10,2),
    stock_quantity INTEGER DEFAULT 0,
    min_stock_quantity INTEGER DEFAULT 5,
    category_id UUID REFERENCES categories(id),
    brand_id UUID REFERENCES brands(id),
    supplier_id UUID REFERENCES suppliers(id),
    image_url TEXT,
    is_active BOOLEAN DEFAULT true,
    is_featured BOOLEAN DEFAULT false,
    is_new_product BOOLEAN DEFAULT false,
    sku VARCHAR(100) UNIQUE,
    weight DECIMAL(8,2),
    dimensions VARCHAR(100),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create product_images table for multiple images per product
CREATE TABLE product_images (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    product_id UUID REFERENCES products(id) ON DELETE CASCADE,
    image_url TEXT NOT NULL,
    alt_text VARCHAR(255),
    is_primary BOOLEAN DEFAULT false,
    sort_order INTEGER DEFAULT 0,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create orders table
CREATE TABLE orders (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    order_number VARCHAR(50) UNIQUE NOT NULL,
    customer_name VARCHAR(255) NOT NULL,
    customer_phone VARCHAR(50),
    customer_email VARCHAR(255),
    product_id UUID REFERENCES products(id),
    quantity INTEGER DEFAULT 1,
    unit_price DECIMAL(10,2) NOT NULL,
    total_price DECIMAL(10,2) NOT NULL,
    status VARCHAR(50) DEFAULT 'pending',
    notes TEXT,
    order_date TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    delivery_date TIMESTAMP WITH TIME ZONE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create profit_stats table
CREATE TABLE profit_stats (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    date DATE NOT NULL,
    period VARCHAR(20) NOT NULL, -- daily, weekly, monthly, yearly
    total_revenue DECIMAL(12,2) DEFAULT 0,
    total_cost DECIMAL(12,2) DEFAULT 0,
    total_profit DECIMAL(12,2) DEFAULT 0,
    orders_count INTEGER DEFAULT 0,
    products_sold INTEGER DEFAULT 0,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create RLS (Row Level Security) policies

-- Enable RLS on all tables
ALTER TABLE categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE brands ENABLE ROW LEVEL SECURITY;
ALTER TABLE suppliers ENABLE ROW LEVEL SECURITY;
ALTER TABLE products ENABLE ROW LEVEL SECURITY;
ALTER TABLE product_images ENABLE ROW LEVEL SECURITY;
ALTER TABLE orders ENABLE ROW LEVEL SECURITY;
ALTER TABLE profit_stats ENABLE ROW LEVEL SECURITY;

-- Categories policies
CREATE POLICY "Categories are viewable by everyone" ON categories
    FOR SELECT USING (true);

CREATE POLICY "Categories are insertable by authenticated users" ON categories
    FOR INSERT WITH CHECK (auth.role() = 'authenticated');

CREATE POLICY "Categories are updatable by authenticated users" ON categories
    FOR UPDATE USING (auth.role() = 'authenticated');

CREATE POLICY "Categories are deletable by authenticated users" ON categories
    FOR DELETE USING (auth.role() = 'authenticated');

-- Brands policies
CREATE POLICY "Brands are viewable by everyone" ON brands
    FOR SELECT USING (true);

CREATE POLICY "Brands are insertable by authenticated users" ON brands
    FOR INSERT WITH CHECK (auth.role() = 'authenticated');

CREATE POLICY "Brands are updatable by authenticated users" ON brands
    FOR UPDATE USING (auth.role() = 'authenticated');

CREATE POLICY "Brands are deletable by authenticated users" ON brands
    FOR DELETE USING (auth.role() = 'authenticated');

-- Suppliers policies
CREATE POLICY "Suppliers are viewable by authenticated users" ON suppliers
    FOR SELECT USING (auth.role() = 'authenticated');

CREATE POLICY "Suppliers are insertable by authenticated users" ON suppliers
    FOR INSERT WITH CHECK (auth.role() = 'authenticated');

CREATE POLICY "Suppliers are updatable by authenticated users" ON suppliers
    FOR UPDATE USING (auth.role() = 'authenticated');

CREATE POLICY "Suppliers are deletable by authenticated users" ON suppliers
    FOR DELETE USING (auth.role() = 'authenticated');

-- Products policies
CREATE POLICY "Products are viewable by everyone" ON products
    FOR SELECT USING (is_active = true);

CREATE POLICY "Products are insertable by authenticated users" ON products
    FOR INSERT WITH CHECK (auth.role() = 'authenticated');

CREATE POLICY "Products are updatable by authenticated users" ON products
    FOR UPDATE USING (auth.role() = 'authenticated');

CREATE POLICY "Products are deletable by authenticated users" ON products
    FOR DELETE USING (auth.role() = 'authenticated');

-- Product images policies
CREATE POLICY "Product images are viewable by everyone" ON product_images
    FOR SELECT USING (true);

CREATE POLICY "Product images are insertable by authenticated users" ON product_images
    FOR INSERT WITH CHECK (auth.role() = 'authenticated');

CREATE POLICY "Product images are updatable by authenticated users" ON product_images
    FOR UPDATE USING (auth.role() = 'authenticated');

CREATE POLICY "Product images are deletable by authenticated users" ON product_images
    FOR DELETE USING (auth.role() = 'authenticated');

-- Orders policies
CREATE POLICY "Orders are viewable by authenticated users" ON orders
    FOR SELECT USING (auth.role() = 'authenticated');

CREATE POLICY "Orders are insertable by everyone" ON orders
    FOR INSERT WITH CHECK (true);

CREATE POLICY "Orders are updatable by authenticated users" ON orders
    FOR UPDATE USING (auth.role() = 'authenticated');

CREATE POLICY "Orders are deletable by authenticated users" ON orders
    FOR DELETE USING (auth.role() = 'authenticated');

-- Profit stats policies
CREATE POLICY "Profit stats are viewable by authenticated users" ON profit_stats
    FOR SELECT USING (auth.role() = 'authenticated');

CREATE POLICY "Profit stats are insertable by authenticated users" ON profit_stats
    FOR INSERT WITH CHECK (auth.role() = 'authenticated');

CREATE POLICY "Profit stats are updatable by authenticated users" ON profit_stats
    FOR UPDATE USING (auth.role() = 'authenticated');

CREATE POLICY "Profit stats are deletable by authenticated users" ON profit_stats
    FOR DELETE USING (auth.role() = 'authenticated');

-- Create indexes for better performance
CREATE INDEX idx_products_category_id ON products(category_id);
CREATE INDEX idx_products_brand_id ON products(brand_id);
CREATE INDEX idx_products_is_featured ON products(is_featured);
CREATE INDEX idx_products_is_new_product ON products(is_new_product);
CREATE INDEX idx_products_is_active ON products(is_active);
CREATE INDEX idx_products_price ON products(price);
CREATE INDEX idx_products_stock_quantity ON products(stock_quantity);

CREATE INDEX idx_product_images_product_id ON product_images(product_id);
CREATE INDEX idx_product_images_is_primary ON product_images(is_primary);

CREATE INDEX idx_orders_status ON orders(status);
CREATE INDEX idx_orders_order_date ON orders(order_date);
CREATE INDEX idx_orders_customer_email ON orders(customer_email);

CREATE INDEX idx_profit_stats_date ON profit_stats(date);
CREATE INDEX idx_profit_stats_period ON profit_stats(period);

-- Create functions for automatic timestamps
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ language 'plpgsql';

-- Create triggers for automatic updated_at
CREATE TRIGGER update_categories_updated_at BEFORE UPDATE ON categories
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_brands_updated_at BEFORE UPDATE ON brands
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_suppliers_updated_at BEFORE UPDATE ON suppliers
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_products_updated_at BEFORE UPDATE ON products
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_orders_updated_at BEFORE UPDATE ON orders
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- Insert sample data

-- Sample categories
INSERT INTO categories (name, name_arabic, description, description_arabic, is_featured) VALUES
('Stationery', 'قرطاسية', 'School and office supplies', 'مستلزمات مدرسية ومكتبية', true),
('Perfumes', 'عطور', 'Luxury perfumes and fragrances', 'عطور فاخرة', true),
('Games', 'ألعاب', 'Educational and entertainment games', 'ألعاب تعليمية وترفيهية', true),
('Headphones', 'سماعات', 'High-quality headphones and earphones', 'سماعات عالية الجودة', true),
('Toys', 'ألعاب أطفال', 'Children toys and games', 'ألعاب الأطفال', false),
('Books', 'كتب', 'Educational books and novels', 'كتب تعليمية وروايات', false);

-- Sample brands
INSERT INTO brands (name, name_arabic, description, description_arabic, is_featured) VALUES
('Parker', 'باركر', 'Premium writing instruments', 'أدوات كتابة فاخرة', true),
('Montblanc', 'مونت بلانك', 'Luxury writing instruments', 'أدوات كتابة فاخرة', true),
('Chanel', 'شانيل', 'Luxury perfumes', 'عطور فاخرة', true),
('Dior', 'ديور', 'Premium fragrances', 'عطور فاخرة', true),
('Sony', 'سوني', 'High-quality electronics', 'إلكترونيات عالية الجودة', true),
('Samsung', 'سامسونج', 'Premium electronics', 'إلكترونيات فاخرة', true);

-- Sample suppliers
INSERT INTO suppliers (name, name_arabic, contact_person, phone, email) VALUES
('ABC Supplies', 'إمدادات ABC', 'Ahmed Ali', '+962785462983', 'ahmed@abcsupplies.com'),
('XYZ Trading', 'تجارة XYZ', 'Fatima Hassan', '+962785462984', 'fatima@xyztrading.com'),
('Quality Imports', 'استيراد الجودة', 'Omar Khalil', '+962785462985', 'omar@qualityimports.com');

-- Sample products
INSERT INTO products (name, name_arabic, description, description_arabic, price, cost_price, stock_quantity, min_stock_quantity, category_id, brand_id, supplier_id, is_featured, is_new_product, sku) 
SELECT 
    'Parker Fountain Pen',
    'قلم باركر حبر',
    'Premium fountain pen with gold nib',
    'قلم حبر فاخر برأس ذهبي',
    150.00,
    100.00,
    25,
    5,
    c.id,
    b.id,
    s.id,
    true,
    true,
    'PARK-001'
FROM categories c, brands b, suppliers s
WHERE c.name = 'Stationery' AND b.name = 'Parker' AND s.name = 'ABC Supplies';

INSERT INTO products (name, name_arabic, description, description_arabic, price, cost_price, stock_quantity, min_stock_quantity, category_id, brand_id, supplier_id, is_featured, is_new_product, sku)
SELECT 
    'Chanel N°5 Perfume',
    'عطر شانيل رقم 5',
    'Classic luxury perfume',
    'عطر فاخر كلاسيكي',
    300.00,
    200.00,
    15,
    3,
    c.id,
    b.id,
    s.id,
    true,
    false,
    'CHAN-001'
FROM categories c, brands b, suppliers s
WHERE c.name = 'Perfumes' AND b.name = 'Chanel' AND s.name = 'XYZ Trading';

INSERT INTO products (name, name_arabic, description, description_arabic, price, cost_price, stock_quantity, min_stock_quantity, category_id, brand_id, supplier_id, is_featured, is_new_product, sku)
SELECT 
    'Sony WH-1000XM4 Headphones',
    'سماعات سوني WH-1000XM4',
    'Premium noise-cancelling headphones',
    'سماعات عزل ضوضاء فاخرة',
    500.00,
    350.00,
    10,
    2,
    c.id,
    b.id,
    s.id,
    true,
    true,
    'SONY-001'
FROM categories c, brands b, suppliers s
WHERE c.name = 'Headphones' AND b.name = 'Sony' AND s.name = 'Quality Imports';

-- Create storage bucket for product images
INSERT INTO storage.buckets (id, name, public) VALUES ('product-images', 'product-images', true);

-- Create storage policy for product images
CREATE POLICY "Product images are publicly accessible" ON storage.objects
    FOR SELECT USING (bucket_id = 'product-images');

CREATE POLICY "Product images can be uploaded by authenticated users" ON storage.objects
    FOR INSERT WITH CHECK (bucket_id = 'product-images' AND auth.role() = 'authenticated');

CREATE POLICY "Product images can be updated by authenticated users" ON storage.objects
    FOR UPDATE USING (bucket_id = 'product-images' AND auth.role() = 'authenticated');

CREATE POLICY "Product images can be deleted by authenticated users" ON storage.objects
    FOR DELETE USING (bucket_id = 'product-images' AND auth.role() = 'authenticated');
