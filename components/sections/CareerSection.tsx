import Link from "next/link";
import { MapPin } from "lucide-react";
import { Button } from "@/components/ui/Button";
import type { JobPost } from "@/types/career";

type CareerSectionProps = {
  jobs: JobPost[];
};

export function CareerSection({ jobs }: CareerSectionProps) {
  return (
    <section className="bg-[#f5f1ea] px-6 py-24">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.3em] text-neutral-500">
              Tuyển dụng
            </p>
            <h2 className="mt-4 text-4xl font-black tracking-tight text-neutral-950 md:text-5xl">
              Cùng phát triển trong ngành may mặc hiện đại.
            </h2>
            <p className="mt-6 leading-8 text-neutral-700">
              Doanh nghiệp thường xuyên tuyển dụng các vị trí sản xuất, kỹ thuật,
              kiểm soát chất lượng và vận hành. Ứng viên có thể nộp hồ sơ trực tiếp
              qua website.
            </p>

            <div className="mt-8">
              <Button href="/tuyen-dung">Xem vị trí tuyển dụng</Button>
            </div>
          </div>

          <div className="space-y-4">
            {jobs.map((job) => (
              <Link
                href={`/tuyen-dung/${job.slug}`}
                key={job.id}
                className="block rounded-[1.5rem] border border-neutral-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-xl"
              >
                <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
                  <div>
                    <h3 className="text-xl font-black text-neutral-950">
                      {job.title}
                    </h3>
                    <p className="mt-2 text-sm text-neutral-600">
                      {job.employment_type}
                    </p>
                  </div>

                  <div className="flex items-center gap-2 text-sm text-neutral-600">
                    <MapPin size={16} />
                    {job.location}
                  </div>
                </div>
              </Link>
            ))}

            {jobs.length === 0 && (
              <div className="rounded-[1.5rem] border border-neutral-200 bg-white p-6 text-neutral-600">
                Chưa có vị trí tuyển dụng nổi bật.
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}