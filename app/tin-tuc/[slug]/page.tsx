import Link from "next/link";
import { notFound } from "next/navigation";
import {
  getPublicNewsPostBySlug,
  getPublicNewsPosts,
} from "@/services/newsService";

type NewsDetailPageProps = {
  params: Promise<{
    slug: string;
  }>;
};

export const dynamic = "force-dynamic";

export async function generateStaticParams() {
  const posts = await getPublicNewsPosts();

  return posts.map((post) => ({
    slug: post.slug,
  }));
}

export default async function NewsDetailPage({ params }: NewsDetailPageProps) {
  const { slug } = await params;
  const post = await getPublicNewsPostBySlug(slug);

  if (!post) {
    notFound();
  }

  return (
    <main>
      <section className="bg-[#f5f1ea] px-6 pb-20 pt-36">
        <div className="mx-auto max-w-4xl">
          <Link
            href="/tin-tuc"
            className="text-sm font-semibold text-neutral-600 hover:text-neutral-950"
          >
            ← Quay lại tin tức
          </Link>

          <p className="mt-10 text-sm font-bold uppercase tracking-[0.3em] text-neutral-500">
            {post.category}
          </p>

          <h1 className="mt-5 text-5xl font-black leading-tight tracking-tight text-neutral-950 md:text-7xl">
            {post.title}
          </h1>

          <p className="mt-6 text-neutral-600">
            Đăng ngày {new Date(post.created_at).toLocaleDateString("vi-VN")}
          </p>
        </div>
      </section>

      <section className="bg-white px-6 py-20">
        <article className="mx-auto max-w-4xl rounded-[2rem] border border-neutral-200 bg-neutral-50 p-8">
          <p className="text-xl font-semibold leading-9 text-neutral-800">
            {post.excerpt}
          </p>

          <div className="mt-8 whitespace-pre-line text-lg leading-9 text-neutral-700">
            {post.content}
          </div>
        </article>
      </section>
    </main>
  );
}