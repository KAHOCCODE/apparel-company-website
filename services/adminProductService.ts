import { supabaseAdmin } from "@/lib/supabase-admin";

export type CreateProductInput = {
  name: string;
  slug: string;
  category: string;
  material: string;
  description: string;
  colors: string[];
  applications: string[];
  imageUrl?: string | null;
  imagePath?: string | null;
  isFeatured: boolean;
  isActive: boolean;
};

export type UpdateProductInput = CreateProductInput;

export async function getAdminProducts() {
  const { data, error } = await supabaseAdmin
    .from("products")
    .select("*")
    .order("created_at", { ascending: false });

  if (error) {
    throw new Error(error.message);
  }

  return data || [];
}

export async function getAdminProductById(id: string) {
  const { data, error } = await supabaseAdmin
    .from("products")
    .select("*")
    .eq("id", id)
    .single();

  if (error) {
    return null;
  }

  return data;
}

export async function createAdminProduct(data: CreateProductInput) {
  const { error } = await supabaseAdmin.from("products").insert({
    name: data.name,
    slug: data.slug,
    category: data.category,
    material: data.material,
    description: data.description,
    colors: data.colors,
    applications: data.applications,
    image_url: data.imageUrl || null,
    image_path: data.imagePath || null,
    is_featured: data.isFeatured,
    is_active: data.isActive,
  });

  if (error) {
    throw new Error(error.message);
  }
}

export async function updateAdminProduct(id: string, data: UpdateProductInput) {
  const { error } = await supabaseAdmin
    .from("products")
    .update({
      name: data.name,
      slug: data.slug,
      category: data.category,
      material: data.material,
      description: data.description,
      colors: data.colors,
      applications: data.applications,
      image_url: data.imageUrl || null,
      image_path: data.imagePath || null,
      is_featured: data.isFeatured,
      is_active: data.isActive,
    })
    .eq("id", id);

  if (error) {
    throw new Error(error.message);
  }
}

export async function deleteAdminProduct(id: string) {
  const { error } = await supabaseAdmin.from("products").delete().eq("id", id);

  if (error) {
    throw new Error(error.message);
  }
}