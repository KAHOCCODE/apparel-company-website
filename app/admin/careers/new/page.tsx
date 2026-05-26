import { redirect } from "next/navigation";
import { isAdminAuthenticated } from "@/lib/admin-auth";
import { CareerForm } from "@/components/admin/CareerForm";
import { AdminShell } from "@/components/admin/AdminShell";

export default async function NewCareerPage() {
  const isAdmin = await isAdminAuthenticated();

  if (!isAdmin) {
    redirect("/admin/login");
  }

  return (
    <AdminShell
      eyebrow="Tuyển dụng"
      title="Thêm tin tuyển dụng"
      description="Nhập thông tin vị trí tuyển dụng để hiển thị trên website."
    >
      <CareerForm />
    </AdminShell>
  );
}