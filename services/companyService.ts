import { supabase } from "@/lib/supabase";
import type { CompanyProfile } from "@/types/company";

export const fallbackCompanyProfile: CompanyProfile = {
  id: 1,
  company_name: "FABRIX",
  logo_text: "FABRIX",
  hero_badge: "Doanh nghiệp may mặc thế hệ mới",
  hero_title: "Định hình tương lai ngành may mặc bằng công nghệ và thiết kế.",
  hero_description:
    "FABRIX giới thiệu năng lực sản xuất, sản phẩm mẫu, quy trình công nghệ, tuyển dụng và kênh liên hệ dành cho đối tác, khách hàng và ứng viên.",
  short_description:
    "Doanh nghiệp may mặc hiện đại, kết hợp năng lực sản xuất, thiết kế và công nghệ số.",
  hotline: "0900 000 000",
  zalo_phone: "0900 000 000",
  email: "contact@fabrix.vn",
  address: "Khu công nghiệp, Việt Nam",
  facebook_url: null,
  messenger_url: null,
  google_map_url: null,
  updated_at: new Date().toISOString(),
};

export async function getCompanyProfile(): Promise<CompanyProfile> {
  const { data, error } = await supabase
    .from("company_profiles")
    .select("*")
    .eq("id", 1)
    .single();

  if (error || !data) {
    return fallbackCompanyProfile;
  }

  return data;
}