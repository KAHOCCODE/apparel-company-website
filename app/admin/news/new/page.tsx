import { redirect } from "next/navigation";
import { isAdminAuthenticated } from "@/lib/admin-auth";
import { NewsForm } from "@/components/admin/NewsForm";
import { AdminShell } from "@/components/admin/AdminShell";

export default async function NewNewsPage() {
  const isAdmin = await isAdminAuthenticated();

  if (!isAdmin) {
    redirect("/admin/login");
  }

  return (
    <AdminShell
      eyebrow="Tin tức"
      title="Thêm bài viết"
      description="Nhập thông tin bài viết để hiển thị trên website."
    >
      <NewsForm />
    </AdminShell>
  );
}