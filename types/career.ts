export type JobPost = {
  id: string;
  title: string;
  slug: string;
  department: string;
  location: string;
  employment_type: string;
  experience: string;
  quantity: string | null;
  description: string;
  requirements: string;
  benefits: string;
  is_featured: boolean;
  is_active: boolean;
  created_at: string;
  updated_at: string;
};