/*
  # Initial Database Schema for DURANIMPORT E-commerce
  
  1. New Tables
    - products: iPhone inventory with details
    - customers: Customer accounts and profiles
    - orders: Customer orders
    - order_items: Individual items in orders
    - admin_users: Administrative users
  
  2. Security
    - Enable RLS on all tables
    - Basic restrictive policies
*/

-- Products Table
CREATE TABLE IF NOT EXISTS products (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  model text NOT NULL,
  capacity text NOT NULL,
  color text DEFAULT '',
  condition text NOT NULL CHECK (condition IN ('Excellent', 'Très bon', 'Bon')),
  price integer NOT NULL,
  original_price integer,
  stock integer NOT NULL DEFAULT 0,
  battery_health integer NOT NULL DEFAULT 85 CHECK (battery_health >= 80 AND battery_health <= 100),
  badge text CHECK (badge IN ('new', 'sale', 'popular', NULL)),
  image text DEFAULT '',
  gallery text[] DEFAULT '{}',
  description text DEFAULT '',
  features text[] DEFAULT '{}',
  is_active boolean DEFAULT true,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Customers Table
CREATE TABLE IF NOT EXISTS customers (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  email text UNIQUE NOT NULL,
  password_hash text NOT NULL,
  name text NOT NULL,
  phone text NOT NULL,
  avatar text DEFAULT '',
  address_street text DEFAULT '',
  address_city text DEFAULT 'Dakar',
  address_country text DEFAULT 'Sénégal',
  is_verified boolean DEFAULT false,
  is_active boolean DEFAULT true,
  total_orders integer DEFAULT 0,
  total_spent integer DEFAULT 0,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Orders Table
CREATE TABLE IF NOT EXISTS orders (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  order_number text UNIQUE NOT NULL,
  customer_id uuid NOT NULL REFERENCES customers(id),
  status text NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'processing', 'shipped', 'delivered', 'cancelled')),
  subtotal integer NOT NULL,
  shipping_cost integer DEFAULT 0,
  tax integer DEFAULT 0,
  total integer NOT NULL,
  payment_method text NOT NULL CHECK (payment_method IN ('mtn', 'moov', 'celtis', 'cash')),
  payment_status text DEFAULT 'pending' CHECK (payment_status IN ('pending', 'paid', 'failed', 'refunded')),
  shipping_name text NOT NULL,
  shipping_phone text NOT NULL,
  shipping_address text NOT NULL,
  shipping_city text NOT NULL,
  notes text DEFAULT '',
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Order Items Table
CREATE TABLE IF NOT EXISTS order_items (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  order_id uuid NOT NULL REFERENCES orders(id) ON DELETE CASCADE,
  product_id uuid NOT NULL REFERENCES products(id),
  product_name text NOT NULL,
  quantity integer NOT NULL CHECK (quantity > 0),
  price integer NOT NULL,
  created_at timestamptz DEFAULT now()
);

-- Admin Users Table
CREATE TABLE IF NOT EXISTS admin_users (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  username text UNIQUE NOT NULL,
  password_hash text NOT NULL,
  name text NOT NULL,
  role text DEFAULT 'admin' CHECK (role IN ('admin', 'manager', 'staff')),
  is_active boolean DEFAULT true,
  last_login timestamptz,
  created_at timestamptz DEFAULT now()
);

-- Enable Row Level Security
ALTER TABLE products ENABLE ROW LEVEL SECURITY;
ALTER TABLE customers ENABLE ROW LEVEL SECURITY;
ALTER TABLE orders ENABLE ROW LEVEL SECURITY;
ALTER TABLE order_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE admin_users ENABLE ROW LEVEL SECURITY;

-- Products Policies
CREATE POLICY "Products are viewable by everyone"
  ON products FOR SELECT
  USING (is_active = true);

-- Customers Policies
CREATE POLICY "Customers can view own data"
  ON customers FOR SELECT
  TO authenticated
  USING (auth.uid() = id);

CREATE POLICY "Customers can register"
  ON customers FOR INSERT
  WITH CHECK (true);

CREATE POLICY "Customers can update own data"
  ON customers FOR UPDATE
  TO authenticated
  USING (auth.uid() = id)
  WITH CHECK (auth.uid() = id);

-- Orders Policies
CREATE POLICY "Customers can view own orders"
  ON orders FOR SELECT
  TO authenticated
  USING (customer_id = auth.uid());

CREATE POLICY "Customers can create orders"
  ON orders FOR INSERT
  TO authenticated
  WITH CHECK (customer_id = auth.uid());

-- Order Items Policies
CREATE POLICY "Customers can view own order items"
  ON order_items FOR SELECT
  TO authenticated
  USING (order_id IN (SELECT id FROM orders WHERE customer_id = auth.uid()));

-- Insert sample admin user
INSERT INTO admin_users (username, password_hash, name, role)
VALUES ('admin', 'admin123', 'Administrateur', 'admin')
ON CONFLICT (username) DO NOTHING;

-- Insert sample products
INSERT INTO products (name, model, capacity, color, condition, price, original_price, stock, battery_health, badge, image, description) VALUES
('iPhone 15 Pro Max', 'iPhone 15 Pro Max', '256GB', 'Titane noir', 'Excellent', 850000, 1050000, 12, 95, 'new', 'https://images.pexels.com/photos/1294886/pexels-photo-1294886.jpeg', 'iPhone 15 Pro Max reconditionné.'),
('iPhone 15 Pro', 'iPhone 15 Pro', '128GB', 'Titane bleu', 'Excellent', 720000, 890000, 18, 92, 'popular', 'https://images.pexels.com/photos/1294886/pexels-photo-1294886.jpeg', 'iPhone 15 Pro reconditionné.'),
('iPhone 14 Pro Max', 'iPhone 14 Pro Max', '256GB', 'Violet foncé', 'Très bon', 650000, 800000, 25, 88, 'sale', 'https://images.pexels.com/photos/699953/pexels-photo-699953.jpeg', 'iPhone 14 Pro Max reconditionné.'),
('iPhone 14 Pro', 'iPhone 14 Pro', '128GB', 'Or', 'Très bon', 520000, 650000, 20, 90, NULL, 'https://images.pexels.com/photos/1294886/pexels-photo-1294886.jpeg', 'iPhone 14 Pro reconditionné.'),
('iPhone 13 Pro', 'iPhone 13 Pro', '256GB', 'Gris sidéral', 'Bon', 420000, 550000, 30, 85, 'sale', 'https://images.pexels.com/photos/699953/pexels-photo-699953.jpeg', 'iPhone 13 Pro reconditionné.'),
('iPhone 13', 'iPhone 13', '128GB', 'Bleu', 'Bon', 340000, 420000, 45, 87, NULL, 'https://images.pexels.com/photos/1294886/pexels-photo-1294886.jpeg', 'iPhone 13 reconditionné.'),
('iPhone 12 Pro', 'iPhone 12 Pro', '128GB', 'Argent', 'Bon', 290000, 380000, 22, 82, NULL, 'https://images.pexels.com/photos/699953/pexels-photo-699953.jpeg', 'iPhone 12 Pro reconditionné.'),
('iPhone 12', 'iPhone 12', '64GB', 'Vert', 'Bon', 230000, 300000, 35, 86, 'sale', 'https://images.pexels.com/photos/1294886/pexels-photo-1294886.jpeg', 'iPhone 12 reconditionné.'),
('iPhone 11 Pro', 'iPhone 11 Pro', '256GB', 'Vert nuit', 'Très bon', 210000, 280000, 15, 89, NULL, 'https://images.pexels.com/photos/699953/pexels-photo-699953.jpeg', 'iPhone 11 Pro reconditionné.'),
('iPhone 11', 'iPhone 11', '128GB', 'Rouge', 'Bon', 175000, 230000, 40, 84, 'popular', 'https://images.pexels.com/photos/1294886/pexels-photo-1294886.jpeg', 'iPhone 11 reconditionné.'),
('iPhone XR', 'iPhone XR', '128GB', 'Jaune', 'Bon', 145000, 190000, 28, 88, NULL, 'https://images.pexels.com/photos/699953/pexels-photo-699953.jpeg', 'iPhone XR reconditionné.'),
('iPhone SE (2022)', 'iPhone SE (3e gén.)', '64GB', 'Minuit', 'Excellent', 165000, 210000, 50, 92, 'new', 'https://images.pexels.com/photos/1294886/pexels-photo-1294886.jpeg', 'iPhone SE 2022 reconditionné.')
ON CONFLICT DO NOTHING;

-- Create indexes
CREATE INDEX IF NOT EXISTS idx_products_model ON products(model);
CREATE INDEX IF NOT EXISTS idx_products_price ON products(price);
CREATE INDEX IF NOT EXISTS idx_orders_customer ON orders(customer_id);
CREATE INDEX IF NOT EXISTS idx_orders_status ON orders(status);
