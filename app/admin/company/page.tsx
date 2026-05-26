import { redirect } from "next/navigation";
import { isAdminAuthenticated } from "@/lib/admin-auth";
import { CompanyForm } from "@/components/admin/CompanyForm";
import { getAdminCompanyProfile } from "@/services/adminCompanyService";
import { fallbackCompanyProfile } from "@/services/companyService";
import { AdminShell } from "@/components/admin/AdminShell";

export const dynamic = "force-dynamic";

export default async function AdminCompanyPage() {
  const isAdmin = await isAdminAuthenticated();

  if (!isAdmin) {
    redirect("/admin/login");
  }

  const profile = await getAdminCompanyProfile();

  return (
    <AdminShell
      eyebrow="Công ty"
      title="Thông tin công ty"
      description="Cập nhật tên công ty, nội dung trang chủ và thông tin liên hệ hiển thị trên website."
    >
      <CompanyForm initialData={profile || fallbackCompanyProfile} />
    </AdminShell>
  );
}