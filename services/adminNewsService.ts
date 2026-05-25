import { supabaseAdmin } from "@/lib/supabase-admin";

export type CreateNewsInput = {
  title: string;
  slug: string;
  category: string;
  excerpt: string;
  content: string;
  isFeatured: boolean;
  isPublished: boolean;
};

export type UpdateNewsInput = CreateNewsInput;

export async function getAdminNewsPosts() {
  const { data, error } = await supabaseAdmin
    .from("news_posts")
    .select("*")
    .order("created_at", { ascending: false });

  if (error) {
    throw new Error(error.message);
  }

  return data || [];
}

export async function getAdminNewsPostById(id: string) {
  const { data, error } = await supabaseAdmin
    .from("news_posts")
    .select("*")
    .eq("id", id)
    .single();

  if (error) {
    return null;
  }

  return data;
}

export async function createAdminNewsPost(data: CreateNewsInput) {
  const { error } = await supabaseAdmin.from("news_posts").insert({
    title: data.title,
    slug: data.slug,
    category: data.category,
    excerpt: data.excerpt,
    content: data.content,
    is_featured: data.isFeatured,
    is_published: data.isPublished,
  });

  if (error) {
    throw new Error(error.message);
  }
}

export async function updateAdminNewsPost(id: string, data: UpdateNewsInput) {
  const { error } = await supabaseAdmin
    .from("news_posts")
    .update({
      title: data.title,
      slug: data.slug,
      category: data.category,
      excerpt: data.excerpt,
      content: data.content,
      is_featured: data.isFeatured,
      is_published: data.isPublished,
      updated_at: new Date().toISOString(),
    })
    .eq("id", id);

  if (error) {
    throw new Error(error.message);
  }
}

export async function deleteAdminNewsPost(id: string) {
  const { error } = await supabaseAdmin
    .from("news_posts")
    .delete()
    .eq("id", id);

  if (error) {
    throw new Error(error.message);
  }
}