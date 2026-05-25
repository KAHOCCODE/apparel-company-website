import { AdminNav } from "@/components/admin/AdminNav";import Link from "next/link";
import { redirect } from "next/navigation";
import { isAdminAuthenticated } from "@/lib/admin-auth";
import { getAdminJobPosts } from "@/services/adminCareerService";
import { DeleteCareerButton } from "@/components/admin/DeleteCareerButton";

export default async function AdminCareersPage() {
  const isAdmin = await isAdminAuthenticated();

  if (!isAdmin) {
    redirect("/admin/login");
  }

  const jobs = await getAdminJobPosts();

  return (
    <main className="min-h-screen bg-[#f5f1ea] px-6 pb-20 pt-36">
      <div className="mx-auto max-w-7xl">
        <AdminNav />
        <div className="flex flex-col justify-between gap-5 md:flex-row md:items-center">
          <div>
            <h1 className="text-5xl font-black text-neutral-950">
              Quản lý tuyển dụng
            </h1>
            <p className="mt-4 text-neutral-700">
              Thêm, sửa, xóa và ẩn hiện các vị trí tuyển dụng.
            </p>
          </div>

          <Link
            href="/admin/careers/new"
            className="rounded-full bg-neutral-950 px-6 py-3 text-sm font-semibold text-white"
          >
            Thêm tin tuyển dụng
          </Link>
        </div>

        <div className="mt-10 space-y-5">
          {jobs.map((job) => (
            <article
              key={job.id}
              className="rounded-[2rem] bg-white p-6 shadow-sm"
            >
              <div className="flex flex-col justify-between gap-5 md:flex-row md:items-start">
                <div>
                  <h2 className="text-2xl font-black text-neutral-950">
                    {job.title}
                  </h2>

                  <p className="mt-2 text-sm text-neutral-600">
                    /tuyen-dung/{job.slug}
                  </p>

                  <p className="mt-4 text-neutral-700">{job.description}</p>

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

                <div className="flex gap-3">
                  <Link
                    href={`/admin/careers/${job.id}/edit`}
                    className="rounded-full bg-neutral-950 px-4 py-2 text-sm font-semibold text-white"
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
      </div>
    </main>
  );
}