export type Product = {
  id: string;
  name: string;
  slug: string;
  category: string;
  material: string;
  description: string;
  colors: string[];
  applications: string[];
  image_url: string | null;
  image_path: string | null;
  is_featured: boolean;
  is_active: boolean;
  created_at: string;
};