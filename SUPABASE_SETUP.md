# Fries & Co. — Supabase Integration & Setup Guide

This guide provides step-by-step instructions to configure your **Supabase** backend (PostgreSQL database, Row Level Security, Authentication, and Storage) and connect it to your **Fries & Co** restaurant website and Admin Panel.

---

## 1. Create a Supabase Project

1. Go to [supabase.com](https://supabase.com) and sign in or create an account.
2. Click **New project**.
3. Choose your organization, name the project (e.g., `fries-and-co`), select a database password, and pick a region close to your customers (e.g., `South Asia (Mumbai)`).
4. Wait for the project provisioning to complete (usually 1-2 minutes).

---

## 2. Run Database Migrations

All SQL definitions and seeds are packaged in:
- [supabase/migrations/setup_all.sql](file:///opt/build/repo/supabase/migrations/setup_all.sql)

### Steps:
1. In the Supabase Dashboard, click **SQL Editor** on the left sidebar.
2. Click **New query**.
3. Copy the entire contents of [setup_all.sql](file:///opt/build/repo/supabase/migrations/setup_all.sql) and paste it into the editor.
4. Click **Run** (or press Ctrl+Enter / Cmd+Enter).
5. You should see a success message (`Success. No rows returned`).

This creates:
- `public.products`: Product catalog with name, category, price, SKU, images, active/featured status, and inventory.
- `public.inventory_logs`: Complete audit history of stock adjustments.
- `public.admin_users`: Explicit whitelist table of authorized administrators.
- `public.is_admin()`: Security definer function checking admin permissions.
- Row Level Security (RLS) policies on all tables.
- Storage bucket `product-images` with public read and admin upload/delete policies.
- 19 initial Fries & Co menu items across all 6 categories (Combos, Fries, Loaded Fries, Sandwiches, Beverages, Dips & Extras).

---

## 3. Create Your Admin User

To secure your admin panel, public registration is completely disabled. You provision administrators directly in Supabase.

### Step 3a: Create the User in Supabase Auth
1. In the Supabase Dashboard, go to **Authentication** -> **Users**.
2. Click **Add user** -> **Create user**.
3. Enter:
   - **User Email**: e.g. `admin@friesandco.com` (or your personal work email).
   - **Password**: A strong password.
   - Check **Auto Confirm User?**: `Yes` (so the email is instantly verified).
4. Click **Create user**.
5. Copy the newly created user's **User UID** (a UUID like `e5b72189-9a2c-47b2-b7b5-...`).

### Step 3b: Grant Admin Role in the Database
Go to **SQL Editor** -> **New Query** and execute:

```sql
INSERT INTO public.admin_users (id, email, full_name, role)
VALUES (
    '<PASTE_USER_UID_HERE>',
    'admin@friesandco.com',
    'Fries & Co Admin',
    'super_admin'
);
```

*(Replace `<PASTE_USER_UID_HERE>` with the copied UUID).*

Now this user is fully authorized to access the `/admin` portal, edit products, adjust inventory, and upload product images.

---

## 4. Get Your Supabase API Keys

1. In the Supabase Dashboard, go to **Project Settings** (gear icon) -> **API**.
2. Copy the following two values:
   - **Project URL**: e.g., `https://abcdefghijklm.supabase.co`
   - **Project API Anon Key**: e.g., `eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...` *(under "Project API keys", labeled `anon` / `public`)*.

> [!IMPORTANT]
> **Never** expose your `service_role` key in frontend code or repository commits. Only the public `anon` key is required on the client side, as all database and storage operations are strictly protected by Row Level Security (RLS).

---

## 5. Configure Netlify Environment Variables

To connect your deployed site to Supabase automatically:

1. Open the Netlify Dashboard for this site.
2. Open **Site configuration** (or Manage) and search for **Environment variables**.
3. Add the following two environment variables:
   - `SUPABASE_URL`: Your Supabase Project URL (`https://your-project-id.supabase.co`)
   - `SUPABASE_ANON_KEY`: Your Supabase anonymous public key (`eyJ...`)
4. Trigger a new deploy (or publish) so the Netlify Function `/.netlify/functions/config` picks up the environment variables.

### Instant In-Browser Setup (Without Redeploying):
You can also connect immediately directly from the `/admin` page:
1. Navigate to `/admin`.
2. Click **Connect Supabase** or **Supabase Settings**.
3. Paste your **Supabase URL** and **Anon Key**.
4. Click **Save & Test Connection**.
5. The credentials will be saved in your browser's local storage and used immediately for all queries, authentication, and image uploads.

---

## 6. Storage Bucket Configuration

The `setup_all.sql` script creates the `product-images` storage bucket automatically. If you wish to verify it manually:
1. Go to **Storage** -> **Buckets** in Supabase.
2. Confirm `product-images` is marked as **Public**.
3. Under **Policies**, confirm that:
   - Public users have `SELECT` (read) permissions.
   - Authenticated admins have `INSERT`, `UPDATE`, and `DELETE` permissions.

---

## 7. Row Level Security (RLS) Summary

| Resource | Public (Anon) Access | Authenticated Admin Access |
| :--- | :--- | :--- |
| `products` | **Read-Only** (active products only) | **Full CRUD** (insert, edit, delete, view inactive) |
| `inventory_logs` | **No Access** (private) | **Full Access** (view audit logs & record adjustments) |
| `admin_users` | **No Access** | **Read List** (super_admin can manage) |
| `product-images` (Storage) | **Read-Only** (load menu images) | **Upload, Update & Delete** |

---

## 8. Admin Panel Features Overview

Once logged in at `/admin`:
- **Dashboard**: High-level metrics (Total Products, Active Items, Out of Stock alerts, Low Stock count, Total Units), stock warnings, and recent activity log.
- **Product Management**: Search, filter by category/status, add new items, edit existing items, delete with confirmation, and upload images with file validation.
- **Inventory Management**: Track stock per item, adjust stock with reasons (restock, sale, wastage), and view complete historical audit trails.
- **Categories**: Category breakdown across Fries, Loaded Fries, Sandwiches, Combos, Beverages, and Dips & Extras.
- **Live Sync**: Changes saved in Admin are immediately reflected on the public website menu.
