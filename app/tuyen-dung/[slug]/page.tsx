import Link from "next/link";
import { notFound } from "next/navigation";
import {
  getPublicJobPostBySlug,
  getPublicJobPosts,
} from "@/services/careerService";

type CareerDetailPageProps = {
  params: Promise<{
    slug: string;
  }>;
};

export const dynamic = "force-dynamic";

export async function generateStaticParams() {
  const jobs = await getPublicJobPosts();

  return jobs.map((job) => ({
    slug: job.slug,
  }));
}

export default async function CareerDetailPage({
  params,
}: CareerDetailPageProps) {
  const { slug } = await params;
  const job = await getPublicJobPostBySlug(slug);

  if (!job) {
    notFound();
  }

  return (
    <main>
      <section className="bg-[#f5f1ea] px-6 pb-20 pt-36">
        <div className="mx-auto max-w-4xl">
          <Link
            href="/tuyen-dung"
            className="text-sm font-semibold text-neutral-600 hover:text-neutral-950"
          >
            ← Quay lại tuyển dụng
          </Link>

          <p className="mt-10 text-sm font-bold uppercase tracking-[0.3em] text-neutral-500">
            {job.department}
          </p>

          <h1 className="mt-5 text-5xl font-black leading-tight tracking-tight text-neutral-950 md:text-7xl">
            {job.title}
          </h1>

          <div className="mt-6 flex flex-wrap gap-3">
            <span className="rounded-full bg-white px-4 py-2 text-sm font-semibold text-neutral-700">
              {job.location}
            </span>

            <span className="rounded-full bg-white px-4 py-2 text-sm font-semibold text-neutral-700">
              {job.employment_type}
            </span>

            <span className="rounded-full bg-white px-4 py-2 text-sm font-semibold text-neutral-700">
              {job.experience}
            </span>

            {job.quantity && (
              <span className="rounded-full bg-white px-4 py-2 text-sm font-semibold text-neutral-700">
                Số lượng: {job.quantity}
              </span>
            )}
          </div>
        </div>
      </section>

      <section className="bg-white px-6 py-20">
        <div className="mx-auto grid max-w-5xl gap-8 lg:grid-cols-[1fr_280px]">
          <article className="space-y-8 rounded-[2rem] border border-neutral-200 bg-neutral-50 p-8">
            <section>
              <h2 className="text-2xl font-black text-neutral-950">
                Mô tả công việc
              </h2>
              <p className="mt-4 whitespace-pre-line leading-8 text-neutral-700">
                {job.description}
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-black text-neutral-950">
                Yêu cầu
              </h2>
              <p className="mt-4 whitespace-pre-line leading-8 text-neutral-700">
                {job.requirements}
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-black text-neutral-950">
                Quyền lợi
              </h2>
              <p className="mt-4 whitespace-pre-line leading-8 text-neutral-700">
                {job.benefits}
              </p>
            </section>
          </article>

          <aside className="h-fit rounded-[2rem] bg-neutral-950 p-6 text-white">
            <h2 className="text-2xl font-black">Ứng tuyển vị trí này</h2>

            <p className="mt-4 text-sm leading-7 text-neutral-300">
              Gửi hồ sơ trực tiếp qua website. Bộ phận tuyển dụng sẽ liên hệ nếu hồ sơ phù hợp.
            </p>

            <Link
              href={`/ung-tuyen?position=${encodeURIComponent(job.title)}`}
              className="mt-6 inline-flex w-full justify-center rounded-full bg-white px-6 py-3 text-sm font-semibold text-neutral-950"
            >
              Ứng tuyển ngay
            </Link>
          </aside>
        </div>
      </section>
    </main>
  );
}