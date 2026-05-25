import { supabaseAdmin } from "@/lib/supabase-admin";

export type CreateJobPostInput = {
  title: string;
  slug: string;
  department: string;
  location: string;
  employmentType: string;
  experience: string;
  quantity: string;
  description: string;
  requirements: string;
  benefits: string;
  isFeatured: boolean;
  isActive: boolean;
};

export type UpdateJobPostInput = CreateJobPostInput;

export async function getAdminJobPosts() {
  const { data, error } = await supabaseAdmin
    .from("job_posts")
    .select("*")
    .order("created_at", { ascending: false });

  if (error) {
    throw new Error(error.message);
  }

  return data || [];
}

export async function getAdminJobPostById(id: string) {
  const { data, error } = await supabaseAdmin
    .from("job_posts")
    .select("*")
    .eq("id", id)
    .single();

  if (error) {
    return null;
  }

  return data;
}

export async function createAdminJobPost(data: CreateJobPostInput) {
  const { error } = await supabaseAdmin.from("job_posts").insert({
    title: data.title,
    slug: data.slug,
    department: data.department,
    location: data.location,
    employment_type: data.employmentType,
    experience: data.experience,
    quantity: data.quantity || null,
    description: data.description,
    requirements: data.requirements,
    benefits: data.benefits,
    is_featured: data.isFeatured,
    is_active: data.isActive,
  });

  if (error) {
    throw new Error(error.message);
  }
}

export async function updateAdminJobPost(id: string, data: UpdateJobPostInput) {
  const { error } = await supabaseAdmin
    .from("job_posts")
    .update({
      title: data.title,
      slug: data.slug,
      department: data.department,
      location: data.location,
      employment_type: data.employmentType,
      experience: data.experience,
      quantity: data.quantity || null,
      description: data.description,
      requirements: data.requirements,
      benefits: data.benefits,
      is_featured: data.isFeatured,
      is_active: data.isActive,
      updated_at: new Date().toISOString(),
    })
    .eq("id", id);

  if (error) {
    throw new Error(error.message);
  }
}

export async function deleteAdminJobPost(id: string) {
  const { error } = await supabaseAdmin
    .from("job_posts")
    .delete()
    .eq("id", id);

  if (error) {
    throw new Error(error.message);
  }
}