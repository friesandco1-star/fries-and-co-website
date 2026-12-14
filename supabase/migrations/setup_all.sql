-- ====================================================================
-- FRIES & CO. — COMPLETE SUPABASE DATABASE & STORAGE SETUP SCRIPT
-- ====================================================================
-- This script contains all tables, indexes, Row Level Security (RLS)
-- policies, storage bucket configuration, and initial seed data.
-- Run this script in your Supabase Project: SQL Editor -> New Query -> Run.
-- ====================================================================

-- 1. UTILITY FUNCTIONS & UPDATED_AT TRIGGER
CREATE OR REPLACE FUNCTION public.handle_updated_at()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = timezone('utc'::text, now());
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- 2. PRODUCTS TABLE
CREATE TABLE IF NOT EXISTS public.products (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name TEXT NOT NULL,
    description TEXT,
    price NUMERIC(10, 2) NOT NULL CHECK (price >= 0),
    category TEXT NOT NULL CHECK (category IN (
        'Fries',
        'Loaded Fries',
        'Sandwiches',
        'Combos',
        'Beverages',
        'Dips & Extras'
    )),
    sku TEXT UNIQUE,
    image_url TEXT,
    additional_images TEXT[] DEFAULT '{}',
    is_active BOOLEAN NOT NULL DEFAULT true,
    is_featured BOOLEAN NOT NULL DEFAULT false,
    stock_quantity INTEGER NOT NULL DEFAULT 0 CHECK (stock_quantity >= 0),
    low_stock_threshold INTEGER NOT NULL DEFAULT 5 CHECK (low_stock_threshold >= 0),
    created_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc'::text, now()),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc'::text, now())
);

DROP TRIGGER IF EXISTS set_products_updated_at ON public.products;
CREATE TRIGGER set_products_updated_at
BEFORE UPDATE ON public.products
FOR EACH ROW
EXECUTE FUNCTION public.handle_updated_at();

-- 3. INVENTORY LOGS TABLE (AUDIT TRAIL)
CREATE TABLE IF NOT EXISTS public.inventory_logs (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    product_id UUID NOT NULL REFERENCES public.products(id) ON DELETE CASCADE,
    change_type TEXT NOT NULL CHECK (change_type IN ('ADD', 'REDUCE', 'SET', 'INITIAL')),
    change_amount INTEGER NOT NULL,
    previous_quantity INTEGER NOT NULL,
    new_quantity INTEGER NOT NULL,
    reason TEXT,
    created_by UUID REFERENCES auth.users(id) ON DELETE SET NULL,
    created_by_email TEXT,
    created_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc'::text, now())
);

-- 4. ADMIN USERS TABLE
CREATE TABLE IF NOT EXISTS public.admin_users (
    id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
    email TEXT NOT NULL UNIQUE,
    full_name TEXT,
    role TEXT NOT NULL DEFAULT 'admin' CHECK (role IN ('admin', 'super_admin')),
    created_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc'::text, now())
);

-- 5. PERFORMANCE INDEXES
CREATE INDEX IF NOT EXISTS idx_products_category ON public.products(category);
CREATE INDEX IF NOT EXISTS idx_products_is_active ON public.products(is_active);
CREATE INDEX IF NOT EXISTS idx_products_is_featured ON public.products(is_featured);
CREATE INDEX IF NOT EXISTS idx_products_stock ON public.products(stock_quantity);
CREATE INDEX IF NOT EXISTS idx_inventory_logs_product_id ON public.inventory_logs(product_id);
CREATE INDEX IF NOT EXISTS idx_inventory_logs_created_at ON public.inventory_logs(created_at DESC);

-- 6. SECURITY HELPER FUNCTION (is_admin)
CREATE OR REPLACE FUNCTION public.is_admin()
RETURNS BOOLEAN AS $$
BEGIN
    IF auth.uid() IS NULL THEN
        RETURN FALSE;
    END IF;

    IF EXISTS (
        SELECT 1 FROM public.admin_users
        WHERE id = auth.uid()
    ) THEN
        RETURN TRUE;
    END IF;

    IF (auth.jwt() -> 'app_metadata' ->> 'role') = 'admin' THEN
        RETURN TRUE;
    END IF;

    RETURN FALSE;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- 7. ENABLE ROW LEVEL SECURITY (RLS)
ALTER TABLE public.products ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.inventory_logs ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.admin_users ENABLE ROW LEVEL SECURITY;

-- 8. PRODUCT POLICIES
DROP POLICY IF EXISTS "Public can view active products" ON public.products;
DROP POLICY IF EXISTS "Admins can view all products" ON public.products;
DROP POLICY IF EXISTS "Admins can insert products" ON public.products;
DROP POLICY IF EXISTS "Admins can update products" ON public.products;
DROP POLICY IF EXISTS "Admins can delete products" ON public.products;

CREATE POLICY "Public can view active products"
ON public.products FOR SELECT
TO public
USING (is_active = true OR public.is_admin());

CREATE POLICY "Admins can insert products"
ON public.products FOR INSERT
TO authenticated
WITH CHECK (public.is_admin());

CREATE POLICY "Admins can update products"
ON public.products FOR UPDATE
TO authenticated
USING (public.is_admin())
WITH CHECK (public.is_admin());

CREATE POLICY "Admins can delete products"
ON public.products FOR DELETE
TO authenticated
USING (public.is_admin());

-- 9. INVENTORY LOGS POLICIES
DROP POLICY IF EXISTS "Admins can view inventory logs" ON public.inventory_logs;
DROP POLICY IF EXISTS "Admins can insert inventory logs" ON public.inventory_logs;

CREATE POLICY "Admins can view inventory logs"
ON public.inventory_logs FOR SELECT
TO authenticated
USING (public.is_admin());

CREATE POLICY "Admins can insert inventory logs"
ON public.inventory_logs FOR INSERT
TO authenticated
WITH CHECK (public.is_admin());

-- 10. ADMIN USERS POLICIES
DROP POLICY IF EXISTS "Admins can view admin list" ON public.admin_users;
DROP POLICY IF EXISTS "Super admins can manage admins" ON public.admin_users;

CREATE POLICY "Admins can view admin list"
ON public.admin_users FOR SELECT
TO authenticated
USING (id = auth.uid() OR public.is_admin());

CREATE POLICY "Super admins can manage admins"
ON public.admin_users FOR ALL
TO authenticated
USING (
    EXISTS (
        SELECT 1 FROM public.admin_users
        WHERE id = auth.uid() AND role = 'super_admin'
    )
);

-- 11. STORAGE BUCKET CONFIGURATION
INSERT INTO storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
VALUES (
    'product-images',
    'product-images',
    true,
    5242880,
    ARRAY['image/jpeg', 'image/png', 'image/webp', 'image/gif', 'image/svg+xml']
)
ON CONFLICT (id) DO UPDATE SET
    public = true,
    file_size_limit = 5242880,
    allowed_mime_types = ARRAY['image/jpeg', 'image/png', 'image/webp', 'image/gif', 'image/svg+xml'];

DROP POLICY IF EXISTS "Public can view product images" ON storage.objects;
DROP POLICY IF EXISTS "Admins can upload product images" ON storage.objects;
DROP POLICY IF EXISTS "Admins can update product images" ON storage.objects;
DROP POLICY IF EXISTS "Admins can delete product images" ON storage.objects;

CREATE POLICY "Public can view product images"
ON storage.objects FOR SELECT
TO public
USING (bucket_id = 'product-images');

CREATE POLICY "Admins can upload product images"
ON storage.objects FOR INSERT
TO authenticated
WITH CHECK (
    bucket_id = 'product-images' AND public.is_admin()
);

CREATE POLICY "Admins can update product images"
ON storage.objects FOR UPDATE
TO authenticated
USING (
    bucket_id = 'product-images' AND public.is_admin()
)
WITH CHECK (
    bucket_id = 'product-images' AND public.is_admin()
);

CREATE POLICY "Admins can delete product images"
ON storage.objects FOR DELETE
TO authenticated
USING (
    bucket_id = 'product-images' AND public.is_admin()
);

-- 12. SEED INITIAL PRODUCTS
INSERT INTO public.products (name, description, price, category, sku, image_url, is_active, is_featured, stock_quantity, low_stock_threshold)
VALUES
-- Combos
('Fries & Fizz', 'Crispy Peri-Peri seasoned fries paired with an ice-cold refreshing beverage.', 230.00, 'Combos', 'FC-COM-001', 'https://images.unsplash.com/photo-1630384060421-cb20d0e0649d?auto=format&fit=crop&w=800&q=85', true, true, 35, 5),
('Snack Pair', 'Freshly toasted Corn Cheese Sandwich + Golden Classic Salted Fries + Chilled Cold Drink.', 360.00, 'Combos', 'FC-COM-002', 'https://images.unsplash.com/photo-1528735602780-2552fd46c7af?auto=format&fit=crop&w=800&q=85', true, true, 22, 5),
('Loaded Meal', 'Signature Paneer Tikka Loaded Fries + Chilled Drink + Extra Garlic Aioli Dip.', 400.00, 'Combos', 'FC-COM-003', 'https://images.unsplash.com/photo-1518013431117-eb1465fa5752?auto=format&fit=crop&w=800&q=85', true, true, 18, 4),
('Share Box for 2', 'Double loaded fries + Cheesy fries + Corn Cheese Sandwich + 2 Chilled Cold Drinks.', 550.00, 'Combos', 'FC-COM-004', 'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=800&q=85', true, true, 12, 3),

-- Fries
('Classic Salted Fries', 'Crispy golden french fries freshly fried to perfection and lightly seasoned with sea salt.', 120.00, 'Fries', 'FC-FRY-001', 'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&w=800&q=85', true, false, 50, 10),
('Peri-Peri Fries', 'Hot golden crispy fries generously tossed in our signature tangy African peri-peri spice blend.', 150.00, 'Fries', 'FC-FRY-002', 'https://images.unsplash.com/photo-1630384060421-cb20d0e0649d?auto=format&fit=crop&w=800&q=85', true, true, 45, 10),
('Cheesy Jalapeño Fries', 'Crispy golden fries smothered in warm cheddar cheese sauce and fiery sliced jalapeños.', 190.00, 'Fries', 'FC-FRY-003', 'https://images.unsplash.com/photo-1585109649139-366815a0d713?auto=format&fit=crop&w=800&q=85', true, false, 28, 6),

-- Loaded Fries
('Paneer Tikka Loaded Fries', 'Crispy fries piled high with smoky marinated paneer tikka, spicy tandoori drizzle, onions and mint herbs.', 240.00, 'Loaded Fries', 'FC-LFR-001', 'https://images.unsplash.com/photo-1518013431117-eb1465fa5752?auto=format&fit=crop&w=800&q=85', true, true, 20, 5),
('Mexican Salsa & Sour Cream Loaded', 'Loaded fries topped with zesty Mexican tomato salsa, black beans, jalapeños, sour cream and crushed nacho chips.', 230.00, 'Loaded Fries', 'FC-LFR-002', 'https://images.unsplash.com/photo-1541592106381-b31e9677c0e5?auto=format&fit=crop&w=800&q=85', true, false, 4, 5),
('BBQ Cheddar Loaded Fries', 'Crisp fries drenched in smoky sweet hickory BBQ sauce, melted sharp cheddar, and scallions.', 220.00, 'Loaded Fries', 'FC-LFR-003', 'https://images.unsplash.com/photo-1576107232684-1279f3908594?auto=format&fit=crop&w=800&q=85', true, false, 16, 5),

-- Sandwiches
('Corn Cheese Grilled Sandwich', 'Golden-grilled white or brown bread stuffed with tender sweet corn, herbs and gooey mozzarella cheese.', 160.00, 'Sandwiches', 'FC-SND-001', 'https://images.unsplash.com/photo-1528735602780-2552fd46c7af?auto=format&fit=crop&w=800&q=85', true, true, 25, 6),
('Paneer Tikka Club Sandwich', 'Triple-decker toasted sandwich packed with spiced grilled paneer, cucumber, tomatoes and mint mayo.', 210.00, 'Sandwiches', 'FC-SND-002', 'https://images.unsplash.com/photo-1567234669003-dce7a7a88821?auto=format&fit=crop&w=800&q=85', true, false, 0, 5),
('Veggie Supreme Cheese Melt', 'Toasted bread layered with crisp capsicum, onions, sweet corn, melted cheddar and house secret spices.', 170.00, 'Sandwiches', 'FC-SND-003', 'https://images.unsplash.com/photo-1509722747041-616f39b57569?auto=format&fit=crop&w=800&q=85', true, false, 14, 4),

-- Beverages
('Chilled Cola (330ml Can)', 'Refreshing fizzy cold beverage, served chilled.', 50.00, 'Beverages', 'FC-BEV-001', 'https://images.unsplash.com/photo-1622483767028-3f66f32aef97?auto=format&fit=crop&w=800&q=85', true, false, 60, 12),
('Lemon Mint Sparkler', 'Zesty freshly squeezed lemon juice with crushed mint leaves and sparkling soda.', 85.00, 'Beverages', 'FC-BEV-002', 'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&w=800&q=85', true, false, 30, 8),
('Classic Cold Coffee', 'Creamy, blended iced cold coffee with a rich roasted aroma and chocolate dusting.', 110.00, 'Beverages', 'FC-BEV-003', 'https://images.unsplash.com/photo-1517701550927-30cf4ba1dba5?auto=format&fit=crop&w=800&q=85', true, false, 19, 5),

-- Dips & Extras
('Signature Garlic Aioli Dip', 'Rich, silky and creamy roasted garlic dip crafted in-house to pair perfectly with our hot fries.', 40.00, 'Dips & Extras', 'FC-DIP-001', 'https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&w=800&q=85', true, false, 40, 10),
('Spicy Peri-Peri Mayo Dip', 'Fiery, zesty mayonnaise dip with a bold kick of peri-peri herbs.', 40.00, 'Dips & Extras', 'FC-DIP-002', 'https://images.unsplash.com/photo-1574484284002-952d92456975?auto=format&fit=crop&w=800&q=85', true, false, 35, 10),
('Warm Cheesy Jalapeño Dip', 'Velvety melted cheese sauce spiked with pickled jalapeño bits.', 45.00, 'Dips & Extras', 'FC-DIP-003', 'https://images.unsplash.com/photo-1579584425555-c3ce17fd4351?auto=format&fit=crop&w=800&q=85', true, false, 28, 8)
ON CONFLICT (sku) DO NOTHING;
