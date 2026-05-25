import Link from "next/link";
import { PageHero } from "@/components/ui/PageHero";
import { jobs } from "@/data/site-data";

export default function CareersPage() {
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
              key={job.title}
              className="rounded-[2rem] border border-neutral-200 bg-neutral-50 p-7"
            >
              <div className="flex flex-col justify-between gap-5 md:flex-row md:items-center">
                <div>
                  <h2 className="text-2xl font-black text-neutral-950">
                    {job.title}
                  </h2>
                  <p className="mt-2 text-neutral-600">
                    {job.type} · {job.location}
                  </p>
                </div>

                <Link
                  href="/ung-tuyen"
                  className="rounded-full bg-neutral-950 px-6 py-3 text-sm font-semibold text-white"
                >
                  Ứng tuyển ngay
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}