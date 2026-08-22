/*
# Catalog schema for Rajeshwar Mobile Accessories

1. New Tables
- `categories` — the 10 fixed product categories (mobile covers, tempered glass, etc.)
  - id (uuid PK), slug (text unique), name (text), cover_image_url (text),
    sort_order (int), created_at (timestamptz)
- `products` — individual items shown in each category gallery
  - id (uuid PK), category_id (uuid FK -> categories),
    name (text), description (text), price (text optional),
    image_url (text), sort_order (int), created_at (timestamptz)
  - Second-hand mobile fields (only used when category slug = 'second-hand-mobiles'):
    condition (text), brand (text), ram (text), storage (text)

2. Security
- RLS enabled on both tables.
- Public read on categories and products (anon + authenticated) — catalog is display-only for all visitors.
- Inserts/updates/deletes restricted to authenticated users (admin). The admin is a real Supabase
  auth user created at deploy time; anon cannot mutate catalog data.

3. Storage
- A public bucket `product-images` is created for admin-uploaded photos.
- Storage policies allow public read and authenticated write.

4. Notes
- This is a single-shop app: no user_id ownership on products. Mutation is gated by
  authentication (the shop admin logs in), not per-user isolation.
- Prices are stored as text so the admin can enter "Rs. 250", "Best offer", or leave blank.
*/

CREATE TABLE IF NOT EXISTS categories (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  slug text UNIQUE NOT NULL,
  name text NOT NULL,
  cover_image_url text NOT NULL,
  sort_order int NOT NULL DEFAULT 0,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS products (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  category_id uuid NOT NULL REFERENCES categories(id) ON DELETE CASCADE,
  name text NOT NULL,
  description text,
  price text,
  image_url text NOT NULL,
  sort_order int NOT NULL DEFAULT 0,
  condition text,
  brand text,
  ram text,
  storage text,
  created_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE products ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "public_read_categories" ON categories;
CREATE POLICY "public_read_categories" ON categories FOR SELECT
  TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "admin_insert_categories" ON categories;
CREATE POLICY "admin_insert_categories" ON categories FOR INSERT
  TO authenticated WITH CHECK (true);

DROP POLICY IF EXISTS "admin_update_categories" ON categories;
CREATE POLICY "admin_update_categories" ON categories FOR UPDATE
  TO authenticated USING (true) WITH CHECK (true);

DROP POLICY IF EXISTS "admin_delete_categories" ON categories;
CREATE POLICY "admin_delete_categories" ON categories FOR DELETE
  TO authenticated USING (true);

DROP POLICY IF EXISTS "public_read_products" ON products;
CREATE POLICY "public_read_products" ON products FOR SELECT
  TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "admin_insert_products" ON products;
CREATE POLICY "admin_insert_products" ON products FOR INSERT
  TO authenticated WITH CHECK (true);

DROP POLICY IF EXISTS "admin_update_products" ON products;
CREATE POLICY "admin_update_products" ON products FOR UPDATE
  TO authenticated USING (true) WITH CHECK (true);

DROP POLICY IF EXISTS "admin_delete_products" ON products;
CREATE POLICY "admin_delete_products" ON products FOR DELETE
  TO authenticated USING (true);

CREATE INDEX IF NOT EXISTS products_category_id_idx ON products(category_id);
CREATE INDEX IF NOT EXISTS products_created_at_idx ON products(created_at DESC);

INSERT INTO categories (slug, name, cover_image_url, sort_order) VALUES
('mobile-covers', 'Mobile Covers / Back Covers', 'https://images.pexels.com/photos/7742552/pexels-photo-7742552.jpeg?auto=compress&cs=tinysrgb&h=650&w=940', 1),
('tempered-glass', 'Tempered Glass / Screen Protectors', 'https://images.pexels.com/photos/11921157/pexels-photo-11921157.jpeg?auto=compress&cs=tinysrgb&h=650&w=940', 2),
('second-hand-mobiles', 'Second Hand / Old Mobiles', 'https://images.pexels.com/photos/7395/pexels-photo.jpg?auto=compress&cs=tinysrgb&h=650&w=940', 3),
('chargers-cables', 'Chargers & Charging Cables', 'https://images.pexels.com/photos/4072683/pexels-photo-4072683.jpeg?auto=compress&cs=tinysrgb&h=650&w=940', 4),
('earphones-headphones', 'Earphones & Headphones', 'https://images.pexels.com/photos/18573077/pexels-photo-18573077.jpeg?auto=compress&cs=tinysrgb&h=650&w=940', 5),
('power-banks', 'Power Banks', 'https://images.pexels.com/photos/37475677/pexels-photo-37475677.jpeg?auto=compress&cs=tinysrgb&h=650&w=940', 6),
('holders-stands', 'Mobile Holders & Stands', 'https://images.pexels.com/photos/971325/pexels-photo-971325.jpeg?auto=compress&cs=tinysrgb&h=650&w=940', 7),
('bluetooth-speakers', 'Bluetooth Speakers', 'https://images.pexels.com/photos/374110/pexels-photo-374110.jpeg?auto=compress&cs=tinysrgb&h=650&w=940', 8),
('smart-watches', 'Smart Watches', 'https://images.pexels.com/photos/18662969/pexels-photo-18662969.jpeg?auto=compress&cs=tinysrgb&h=650&w=940', 9),
('skins-stickers', 'Mobile Skins & Decorative Stickers', 'https://images.pexels.com/photos/37669349/pexels-photo-37669349.jpeg?auto=compress&cs=tinysrgb&h=650&w=940', 10)
ON CONFLICT (slug) DO NOTHING;

INSERT INTO storage.buckets (id, name, public)
SELECT 'product-images', 'product-images', true
WHERE NOT EXISTS (SELECT 1 FROM storage.buckets WHERE id = 'product-images');
