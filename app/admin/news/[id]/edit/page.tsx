import { redirect, notFound } from "next/navigation";
import { isAdminAuthenticated } from "@/lib/admin-auth";
import { NewsForm } from "@/components/admin/NewsForm";
import { getAdminNewsPostById } from "@/services/adminNewsService";
import { AdminShell } from "@/components/admin/AdminShell";

type EditNewsPageProps = {
  params: Promise<{
    id: string;
  }>;
};

export default async function EditNewsPage({ params }: EditNewsPageProps) {
  const isAdmin = await isAdminAuthenticated();

  if (!isAdmin) {
    redirect("/admin/login");
  }

  const { id } = await params;
  const post = await getAdminNewsPostById(id);

  if (!post) {
    notFound();
  }

  return (
    <AdminShell
      eyebrow="Tin tức"
      title="Sửa bài viết"
      description="Cập nhật nội dung bài viết đang hiển thị trên website."
    >
      <NewsForm initialData={post} />
    </AdminShell>
  );
}