import Link from "next/link";
import { redirect } from "next/navigation";
import { isAdminAuthenticated } from "@/lib/admin-auth";
import { getAdminNewsPosts } from "@/services/adminNewsService";
import { DeleteNewsButton } from "@/components/admin/DeleteNewsButton";
import { AdminShell } from "@/components/admin/AdminShell";

export const dynamic = "force-dynamic";

export default async function AdminNewsPage() {
  const isAdmin = await isAdminAuthenticated();

  if (!isAdmin) {
    redirect("/admin/login");
  }

  const posts = await getAdminNewsPosts();

  return (
    <AdminShell
      eyebrow="Tin tức"
      title="Quản lý tin tức"
      description="Thêm, sửa, xóa và ẩn hiện bài viết trên website."
    >
      <div className="mb-5 flex justify-end">
        <Link
          href="/admin/news/new"
          className="rounded-full bg-neutral-950 px-5 py-3 text-sm font-bold text-white"
        >
          Thêm bài viết
        </Link>
      </div>

      <div className="space-y-4">
        {posts.map((post) => (
          <article
            key={post.id}
            className="rounded-[1.5rem] border border-neutral-200 bg-white p-5 shadow-sm sm:rounded-[2rem] sm:p-6"
          >
            <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-start">
              <div className="min-w-0">
                <h2 className="text-2xl font-black text-neutral-950">
                  {post.title}
                </h2>

                <p className="mt-2 break-all text-sm text-neutral-600">
                  /tin-tuc/{post.slug}
                </p>

                <p className="mt-4 leading-7 text-neutral-700">
                  {post.excerpt}
                </p>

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

              <div className="flex shrink-0 gap-3">
                <Link
                  href={`/admin/news/${post.id}/edit`}
                  className="rounded-full bg-neutral-950 px-4 py-2 text-sm font-bold text-white"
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
    </AdminShell>
  );
}