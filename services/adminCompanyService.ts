import { supabaseAdmin } from "@/lib/supabase-admin";
import type { CompanyProfile } from "@/types/company";

export type UpdateCompanyProfileInput = {
  companyName: string;
  logoText: string;
  heroBadge: string;
  heroTitle: string;
  heroDescription: string;
  shortDescription: string;
  hotline: string;
  zaloPhone: string;
  email: string;
  address: string;
  facebookUrl?: string;
  messengerUrl?: string;
  googleMapUrl?: string;
};

export async function getAdminCompanyProfile(): Promise<CompanyProfile | null> {
  const { data, error } = await supabaseAdmin
    .from("company_profiles")
    .select("*")
    .eq("id", 1)
    .single();

  if (error) {
    return null;
  }

  return data;
}

export async function updateAdminCompanyProfile(
  data: UpdateCompanyProfileInput
) {
  const { error } = await supabaseAdmin
    .from("company_profiles")
    .update({
      company_name: data.companyName,
      logo_text: data.logoText,
      hero_badge: data.heroBadge,
      hero_title: data.heroTitle,
      hero_description: data.heroDescription,
      short_description: data.shortDescription,
      hotline: data.hotline,
      zalo_phone: data.zaloPhone,
      email: data.email,
      address: data.address,
      facebook_url: data.facebookUrl || null,
      messenger_url: data.messengerUrl || null,
      google_map_url: data.googleMapUrl || null,
      updated_at: new Date().toISOString(),
    })
    .eq("id", 1);

  if (error) {
    throw new Error(error.message);
  }
}