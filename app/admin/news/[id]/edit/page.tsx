import { AdminNav } from "@/components/admin/AdminNav";
import { redirect, notFound } from "next/navigation";
import { isAdminAuthenticated } from "@/lib/admin-auth";
import { NewsForm } from "@/components/admin/NewsForm";
import { getAdminNewsPostById } from "@/services/adminNewsService";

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
    <main className="min-h-screen bg-[#f5f1ea] px-6 pb-20 pt-36">
      <div className="mx-auto max-w-4xl">
        <AdminNav />
        <h1 className="text-5xl font-black text-neutral-950">
          Sửa bài viết
        </h1>

        <p className="mt-4 text-neutral-700">
          Cập nhật nội dung bài viết đang hiển thị trên website.
        </p>

        <div className="mt-10">
          <NewsForm initialData={post} />
        </div>
      </div>
    </main>
  );
}