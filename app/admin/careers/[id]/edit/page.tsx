import { redirect, notFound } from "next/navigation";
import { isAdminAuthenticated } from "@/lib/admin-auth";
import { CareerForm } from "@/components/admin/CareerForm";
import { getAdminJobPostById } from "@/services/adminCareerService";
import { AdminShell } from "@/components/admin/AdminShell";

type EditCareerPageProps = {
  params: Promise<{
    id: string;
  }>;
};

export default async function EditCareerPage({
  params,
}: EditCareerPageProps) {
  const isAdmin = await isAdminAuthenticated();

  if (!isAdmin) {
    redirect("/admin/login");
  }

  const { id } = await params;
  const job = await getAdminJobPostById(id);

  if (!job) {
    notFound();
  }

  return (
    <AdminShell
      eyebrow="Tuyển dụng"
      title="Sửa tin tuyển dụng"
      description="Cập nhật thông tin vị trí tuyển dụng đang hiển thị trên website."
    >
      <CareerForm initialData={job} />
    </AdminShell>
  );
}