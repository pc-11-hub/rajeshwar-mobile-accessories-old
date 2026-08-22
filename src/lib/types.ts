export interface Category {
  id: string;
  slug: string;
  name: string;
  cover_image_url: string;
  sort_order: number;
  created_at: string;
}

export interface Product {
  id: string;
  category_id: string;
  name: string;
  description: string | null;
  price: string | null;
  image_url: string;
  sort_order: number;
  condition: string | null;
  brand: string | null;
  ram: string | null;
  storage: string | null;
  created_at: string;
}

export interface ProductWithCategory extends Product {
  category?: Category;
}
