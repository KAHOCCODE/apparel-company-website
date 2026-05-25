import { supabaseAdmin } from "@/lib/supabase-admin";

export type CreateProductInput = {
  name: string;
  slug: string;
  category: string;
  material: string;
  description: string;
  colors: string[];
  applications: string[];
  isFeatured: boolean;
  isActive: boolean;
};

export async function getAdminProducts() {
  const { data, error } = await supabaseAdmin
    .from("products")
    .select("*")
    .order("created_at", { ascending: false });

  if (error) {
    throw new Error(error.message);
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
    is_featured: data.isFeatured,
    is_active: data.isActive,
  });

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