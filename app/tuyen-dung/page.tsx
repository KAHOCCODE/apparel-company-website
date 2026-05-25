import Link from "next/link";
import { PageHero } from "@/components/ui/PageHero";
import { getPublicJobPosts } from "@/services/careerService";

export const dynamic = "force-dynamic";

export default async function CareersPage() {
  const jobs = await getPublicJobPosts();

  return (
    <main>
      <PageHero
        eyebrow="Tuyển dụng"
        title="Cơ hội nghề nghiệp trong doanh nghiệp may mặc hiện đại."
        description="Ứng viên có thể xem các vị trí đang tuyển, tìm hiểu mô tả công việc và gửi hồ sơ ứng tuyển trực tiếp qua website."
      />

      <section className="bg-white px-6 py-24">
        <div className="mx-auto max-w-5xl space-y-5">
          {jobs.map((job) => (
            <article
              key={job.id}
              className="rounded-[2rem] border border-neutral-200 bg-neutral-50 p-7 transition hover:-translate-y-1 hover:shadow-xl"
            >
              <div className="flex flex-col justify-between gap-5 md:flex-row md:items-center">
                <div>
                  <p className="text-sm font-semibold text-neutral-500">
                    {job.department} · {job.location}
                  </p>

                  <h2 className="mt-2 text-2xl font-black text-neutral-950">
                    {job.title}
                  </h2>

                  <p className="mt-2 text-neutral-600">
                    {job.employment_type} · {job.experience}
                  </p>
                </div>

                <Link
                  href={`/tuyen-dung/${job.slug}`}
                  className="rounded-full bg-neutral-950 px-6 py-3 text-sm font-semibold text-white"
                >
                  Xem chi tiết
                </Link>
              </div>
            </article>
          ))}

          {jobs.length === 0 && (
            <div className="rounded-[2rem] border border-neutral-200 bg-neutral-50 p-8 text-neutral-600">
              Chưa có vị trí tuyển dụng nào.
            </div>
          )}
        </div>
      </section>
    </main>
  );
}