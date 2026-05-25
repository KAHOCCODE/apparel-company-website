import { supabaseAdmin } from "@/lib/supabase-admin";

export async function getAdminDashboardStats() {
  const [
    contactsTotal,
    contactsNew,
    applicationsTotal,
    applicationsNew,
    productsTotal,
    productsActive,
    newsTotal,
    newsPublished,
    careersTotal,
    careersActive,
  ] = await Promise.all([
    supabaseAdmin.from("contact_messages").select("*", { count: "exact", head: true }),
    supabaseAdmin
      .from("contact_messages")
      .select("*", { count: "exact", head: true })
      .eq("status", "new"),

    supabaseAdmin.from("job_applications").select("*", { count: "exact", head: true }),
    supabaseAdmin
      .from("job_applications")
      .select("*", { count: "exact", head: true })
      .eq("status", "new"),

    supabaseAdmin.from("products").select("*", { count: "exact", head: true }),
    supabaseAdmin
      .from("products")
      .select("*", { count: "exact", head: true })
      .eq("is_active", true),

    supabaseAdmin.from("news_posts").select("*", { count: "exact", head: true }),
    supabaseAdmin
      .from("news_posts")
      .select("*", { count: "exact", head: true })
      .eq("is_published", true),

    supabaseAdmin.from("job_posts").select("*", { count: "exact", head: true }),
    supabaseAdmin
      .from("job_posts")
      .select("*", { count: "exact", head: true })
      .eq("is_active", true),
  ]);

  return {
    contactsTotal: contactsTotal.count || 0,
    contactsNew: contactsNew.count || 0,

    applicationsTotal: applicationsTotal.count || 0,
    applicationsNew: applicationsNew.count || 0,

    productsTotal: productsTotal.count || 0,
    productsActive: productsActive.count || 0,

    newsTotal: newsTotal.count || 0,
    newsPublished: newsPublished.count || 0,

    careersTotal: careersTotal.count || 0,
    careersActive: careersActive.count || 0,
  };
}