import { supabase } from "@/lib/supabase";
import type { JobPost } from "@/types/career";

export async function getPublicJobPosts(): Promise<JobPost[]> {
  const { data, error } = await supabase
    .from("job_posts")
    .select("*")
    .eq("is_active", true)
    .order("created_at", { ascending: false });

  if (error) {
    throw new Error(error.message);
  }

  return data || [];
}

export async function getFeaturedJobPosts(): Promise<JobPost[]> {
  const { data, error } = await supabase
    .from("job_posts")
    .select("*")
    .eq("is_active", true)
    .eq("is_featured", true)
    .order("created_at", { ascending: false })
    .limit(3);

  if (error) {
    throw new Error(error.message);
  }

  return data || [];
}

export async function getPublicJobPostBySlug(
  slug: string
): Promise<JobPost | null> {
  const { data, error } = await supabase
    .from("job_posts")
    .select("*")
    .eq("slug", slug)
    .eq("is_active", true)
    .single();

  if (error) {
    return null;
  }

  return data;
}