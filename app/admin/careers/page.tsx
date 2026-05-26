import Link from "next/link";
import { redirect } from "next/navigation";
import { isAdminAuthenticated } from "@/lib/admin-auth";
import { getAdminJobPosts } from "@/services/adminCareerService";
import { DeleteCareerButton } from "@/components/admin/DeleteCareerButton";
import { AdminShell } from "@/components/admin/AdminShell";

export const dynamic = "force-dynamic";

export default async function AdminCareersPage() {
  const isAdmin = await isAdminAuthenticated();

  if (!isAdmin) {
    redirect("/admin/login");
  }

  const jobs = await getAdminJobPosts();

  return (
    <AdminShell
      eyebrow="Tuyển dụng"
      title="Quản lý tuyển dụng"
      description="Thêm, sửa, xóa và ẩn hiện các vị trí tuyển dụng."
    >
      <div className="mb-5 flex justify-end">
        <Link
          href="/admin/careers/new"
          className="rounded-full bg-neutral-950 px-5 py-3 text-sm font-bold text-white"
        >
          Thêm tin tuyển dụng
        </Link>
      </div>

      <div className="space-y-4">
        {jobs.map((job) => (
          <article
            key={job.id}
            className="rounded-[1.5rem] border border-neutral-200 bg-white p-5 shadow-sm sm:rounded-[2rem] sm:p-6"
          >
            <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-start">
              <div className="min-w-0">
                <h2 className="text-2xl font-black text-neutral-950">
                  {job.title}
                </h2>

                <p className="mt-2 break-all text-sm text-neutral-600">
                  /tuyen-dung/{job.slug}
                </p>

                <p className="mt-4 leading-7 text-neutral-700">
                  {job.description}
                </p>

                <div className="mt-4 flex flex-wrap gap-2">
                  <span className="rounded-full bg-neutral-100 px-3 py-1 text-sm">
                    {job.department}
                  </span>

                  <span className="rounded-full bg-neutral-100 px-3 py-1 text-sm">
                    {job.location}
                  </span>

                  {job.is_featured && (
                    <span className="rounded-full bg-neutral-950 px-3 py-1 text-sm text-white">
                      Nổi bật
                    </span>
                  )}

                  {!job.is_active && (
                    <span className="rounded-full bg-red-100 px-3 py-1 text-sm text-red-700">
                      Đang ẩn
                    </span>
                  )}
                </div>
              </div>

              <div className="flex shrink-0 gap-3">
                <Link
                  href={`/admin/careers/${job.id}/edit`}
                  className="rounded-full bg-neutral-950 px-4 py-2 text-sm font-bold text-white"
                >
                  Sửa
                </Link>

                <DeleteCareerButton id={job.id} />
              </div>
            </div>
          </article>
        ))}

        {jobs.length === 0 && (
          <div className="rounded-[2rem] bg-white p-8 text-neutral-600">
            Chưa có tin tuyển dụng nào.
          </div>
        )}
      </div>
    </AdminShell>
  );
}