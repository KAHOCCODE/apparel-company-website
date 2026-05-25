
import { AdminNav } from "@/components/admin/AdminNav";
import { redirect } from "next/navigation";
import { isAdminAuthenticated } from "@/lib/admin-auth";
import { CompanyForm } from "@/components/admin/CompanyForm";
import { getAdminCompanyProfile } from "@/services/adminCompanyService";
import { fallbackCompanyProfile } from "@/services/companyService";

export const dynamic = "force-dynamic";

export default async function AdminCompanyPage() {
  const isAdmin = await isAdminAuthenticated();

  if (!isAdmin) {
    redirect("/admin/login");
  }

  const profile = await getAdminCompanyProfile();

  return (
    <main className="min-h-screen bg-[#f5f1ea] px-6 pb-20 pt-36">
      <div className="mx-auto max-w-4xl">
        <AdminNav />
        <h1 className="text-5xl font-black text-neutral-950">
          Thông tin công ty
        </h1>

        <p className="mt-4 text-neutral-700">
          Cập nhật tên công ty, nội dung trang chủ và thông tin liên hệ hiển thị trên website.
        </p>

        <div className="mt-10">
          <CompanyForm initialData={profile || fallbackCompanyProfile} />
        </div>
      </div>
    </main>
  );
}