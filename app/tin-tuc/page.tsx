import Link from "next/link";
import { PageHero } from "@/components/ui/PageHero";
import { getPublicNewsPosts } from "@/services/newsService";

export const dynamic = "force-dynamic";

export default async function NewsPage() {
  const posts = await getPublicNewsPosts();

  return (
    <main>
      <PageHero
        eyebrow="Tin tức"
        title="Cập nhật hoạt động công ty, sản phẩm, công nghệ và tuyển dụng."
        description="Khu vực tin tức giúp doanh nghiệp chia sẻ thông tin mới, tăng độ tin cậy và hỗ trợ SEO cho website."
      />

      <section className="bg-white px-6 py-24">
        <div className="mx-auto grid max-w-7xl gap-6 md:grid-cols-3">
          {posts.map((post) => (
            <article
              key={post.id}
              className="rounded-[2rem] border border-neutral-200 bg-neutral-50 p-7 transition hover:-translate-y-2 hover:shadow-xl"
            >
              <div className="text-sm font-medium text-neutral-500">
                {post.category} ·{" "}
                {new Date(post.created_at).toLocaleDateString("vi-VN")}
              </div>

              <h2 className="mt-5 text-2xl font-black text-neutral-950">
                {post.title}
              </h2>

              <p className="mt-4 leading-7 text-neutral-700">{post.excerpt}</p>

              <Link
                href={`/tin-tuc/${post.slug}`}
                className="mt-6 inline-flex rounded-full border border-neutral-300 px-5 py-3 text-sm font-semibold"
              >
                Đọc thêm
              </Link>
            </article>
          ))}

          {posts.length === 0 && (
            <div className="rounded-[2rem] border border-neutral-200 bg-neutral-50 p-8 text-neutral-600">
              Chưa có bài viết nào.
            </div>
          )}
        </div>
      </section>
    </main>
  );
}