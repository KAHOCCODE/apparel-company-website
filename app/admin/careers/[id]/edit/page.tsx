import { AdminNav } from "@/components/admin/AdminNav";
import { redirect, notFound } from "next/navigation";
import { isAdminAuthenticated } from "@/lib/admin-auth";
import { CareerForm } from "@/components/admin/CareerForm";
import { getAdminJobPostById } from "@/services/adminCareerService";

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
    <main className="min-h-screen bg-[#f5f1ea] px-6 pb-20 pt-36">
      <div className="mx-auto max-w-4xl">
        <AdminNav />
        <h1 className="text-5xl font-black text-neutral-950">
          Sửa tin tuyển dụng
        </h1>

        <p className="mt-4 text-neutral-700">
          Cập nhật thông tin vị trí tuyển dụng đang hiển thị trên website.
        </p>

        <div className="mt-10">
          <CareerForm initialData={job} />
        </div>
      </div>
    </main>
  );
}