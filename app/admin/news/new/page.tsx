import { AdminNav } from "@/components/admin/AdminNav";
import { redirect } from "next/navigation";
import { isAdminAuthenticated } from "@/lib/admin-auth";
import { NewsForm } from "@/components/admin/NewsForm";

export default async function NewNewsPage() {
  const isAdmin = await isAdminAuthenticated();

  if (!isAdmin) {
    redirect("/admin/login");
  }

  return (
    <main className="min-h-screen bg-[#f5f1ea] px-6 pb-20 pt-36">
      <div className="mx-auto max-w-4xl">
        <AdminNav />
        <h1 className="text-5xl font-black text-neutral-950">
          Thêm bài viết
        </h1>

        <p className="mt-4 text-neutral-700">
          Nhập thông tin bài viết để hiển thị trên website.
        </p>

        <div className="mt-10">
          <NewsForm />
        </div>
      </div>


    </main>
  );
}