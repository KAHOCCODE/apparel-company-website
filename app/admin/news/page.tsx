import { AdminNav } from "@/components/admin/AdminNav";
import Link from "next/link";
import { redirect } from "next/navigation";
import { isAdminAuthenticated } from "@/lib/admin-auth";
import { getAdminNewsPosts } from "@/services/adminNewsService";
import { DeleteNewsButton } from "@/components/admin/DeleteNewsButton";

export default async function AdminNewsPage() {
  const isAdmin = await isAdminAuthenticated();

  if (!isAdmin) {
    redirect("/admin/login");
  }

  const posts = await getAdminNewsPosts();

  return (
    <main className="min-h-screen bg-[#f5f1ea] px-6 pb-20 pt-36">
      <div className="mx-auto max-w-7xl">
        <AdminNav />
        <div className="flex flex-col justify-between gap-5 md:flex-row md:items-center">
          <div>
            <h1 className="text-5xl font-black text-neutral-950">
              Quản lý tin tức
            </h1>
            <p className="mt-4 text-neutral-700">
              Thêm, sửa, xóa và ẩn hiện bài viết trên website.
            </p>
          </div>

          <Link
            href="/admin/news/new"
            className="rounded-full bg-neutral-950 px-6 py-3 text-sm font-semibold text-white"
          >
            Thêm bài viết
          </Link>
        </div>

        <div className="mt-10 space-y-5">
          {posts.map((post) => (
            <article
              key={post.id}
              className="rounded-[2rem] bg-white p-6 shadow-sm"
            >
              <div className="flex flex-col justify-between gap-5 md:flex-row md:items-start">
                <div>
                  <h2 className="text-2xl font-black text-neutral-950">
                    {post.title}
                  </h2>

                  <p className="mt-2 text-sm text-neutral-600">
                    /tin-tuc/{post.slug}
                  </p>

                  <p className="mt-4 text-neutral-700">{post.excerpt}</p>

                  <div className="mt-4 flex flex-wrap gap-2">
                    <span className="rounded-full bg-neutral-100 px-3 py-1 text-sm">
                      {post.category}
                    </span>

                    {post.is_featured && (
                      <span className="rounded-full bg-neutral-950 px-3 py-1 text-sm text-white">
                        Nổi bật
                      </span>
                    )}

                    {!post.is_published && (
                      <span className="rounded-full bg-red-100 px-3 py-1 text-sm text-red-700">
                        Đang ẩn
                      </span>
                    )}
                  </div>
                </div>

                <div className="flex gap-3">
                  <Link
                    href={`/admin/news/${post.id}/edit`}
                    className="rounded-full bg-neutral-950 px-4 py-2 text-sm font-semibold text-white"
                  >
                    Sửa
                  </Link>

                  <DeleteNewsButton id={post.id} />
                </div>
              </div>
            </article>
          ))}

          {posts.length === 0 && (
            <div className="rounded-[2rem] bg-white p-8 text-neutral-600">
              Chưa có bài viết nào.
            </div>
          )}
        </div>
      </div>
    </main>
  );
}