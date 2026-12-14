-- Fries & Co Supabase Schema Migration: 02_enable_rls.sql
-- Enables Row Level Security (RLS) and defines secure access policies.
-- Public users can ONLY read active products.
-- Admin users can view all, insert, update, and delete products and inventory logs.

-- 1. Helper function: check if authenticated user is an authorized admin
-- Uses SECURITY DEFINER to avoid recursion and allow role validation.
CREATE OR REPLACE FUNCTION public.is_admin()
RETURNS BOOLEAN AS $$
BEGIN
    -- Check if user is authenticated
    IF auth.uid() IS NULL THEN
        RETURN FALSE;
    END IF;

    -- Check if user exists in admin_users table
    IF EXISTS (
        SELECT 1 FROM public.admin_users
        WHERE id = auth.uid()
    ) THEN
        RETURN TRUE;
    END IF;

    -- Also check JWT app_metadata role for admins configured directly via Supabase Auth
    IF (auth.jwt() -> 'app_metadata' ->> 'role') = 'admin' THEN
        RETURN TRUE;
    END IF;

    RETURN FALSE;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- 2. Enable RLS on tables
ALTER TABLE public.products ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.inventory_logs ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.admin_users ENABLE ROW LEVEL SECURITY;

-- 3. Policies for public.products
DROP POLICY IF EXISTS "Public can view active products" ON public.products;
DROP POLICY IF EXISTS "Admins can view all products" ON public.products;
DROP POLICY IF EXISTS "Admins can insert products" ON public.products;
DROP POLICY IF EXISTS "Admins can update products" ON public.products;
DROP POLICY IF EXISTS "Admins can delete products" ON public.products;

-- Public can view active products (customer website)
CREATE POLICY "Public can view active products"
ON public.products FOR SELECT
TO public
USING (is_active = true OR public.is_admin());

-- Only admins can create new products
CREATE POLICY "Admins can insert products"
ON public.products FOR INSERT
TO authenticated
WITH CHECK (public.is_admin());

-- Only admins can update products (price, details, stock, status)
CREATE POLICY "Admins can update products"
ON public.products FOR UPDATE
TO authenticated
USING (public.is_admin())
WITH CHECK (public.is_admin());

-- Only admins can delete products
CREATE POLICY "Admins can delete products"
ON public.products FOR DELETE
TO authenticated
USING (public.is_admin());

-- 4. Policies for public.inventory_logs
DROP POLICY IF EXISTS "Admins can view inventory logs" ON public.inventory_logs;
DROP POLICY IF EXISTS "Admins can insert inventory logs" ON public.inventory_logs;

-- Inventory logs are strictly private to admins
CREATE POLICY "Admins can view inventory logs"
ON public.inventory_logs FOR SELECT
TO authenticated
USING (public.is_admin());

CREATE POLICY "Admins can insert inventory logs"
ON public.inventory_logs FOR INSERT
TO authenticated
WITH CHECK (public.is_admin());

-- 5. Policies for public.admin_users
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
