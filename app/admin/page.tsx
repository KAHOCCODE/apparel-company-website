import Link from "next/link";
import { redirect } from "next/navigation";
import { isAdminAuthenticated } from "@/lib/admin-auth";

export default async function AdminPage() {
  const isAdmin = await isAdminAuthenticated();

  if (!isAdmin) {
    redirect("/admin/login");
  }

  return (
    <main className="min-h-screen bg-[#f5f1ea] px-6 pb-20 pt-36">
      <div className="mx-auto max-w-7xl">
        <h1 className="text-5xl font-black text-neutral-950">
          Admin Dashboard
        </h1>

        <p className="mt-4 text-neutral-700">
          Quản lý thông tin liên hệ, hồ sơ ứng tuyển và nội dung website.
        </p>

        <div className="mt-10 grid gap-6 md:grid-cols-2">
          <Link
            href="/admin/contacts"
            className="rounded-[2rem] bg-white p-8 shadow-sm transition hover:-translate-y-1 hover:shadow-xl"
          >
            <h2 className="text-2xl font-black text-neutral-950">
              Liên hệ khách hàng
            </h2>
            <p className="mt-3 text-neutral-600">
              Xem danh sách khách hàng, đối tác gửi form liên hệ.
            </p>
          </Link>

          <Link
            href="/admin/applications"
            className="rounded-[2rem] bg-white p-8 shadow-sm transition hover:-translate-y-1 hover:shadow-xl"
          >
            <h2 className="text-2xl font-black text-neutral-950">
              Hồ sơ ứng tuyển
            </h2>
            <p className="mt-3 text-neutral-600">
              Xem danh sách ứng viên và thông tin CV đã gửi.
            </p>
          </Link>

          <Link
            href="/admin/products"
            className="rounded-[2rem] bg-white p-8 shadow-sm transition hover:-translate-y-1 hover:shadow-xl"
          >
            <h2 className="text-2xl font-black text-neutral-950">
              Quản lý sản phẩm
            </h2>
            <p className="mt-3 text-neutral-600">
              Thêm, xem và xóa sản phẩm giới thiệu trên website.
            </p>
          </Link>

          <Link
            href="/admin/news"
            className="rounded-[2rem] bg-white p-8 shadow-sm transition hover:-translate-y-1 hover:shadow-xl"
          >
            <h2 className="text-2xl font-black text-neutral-950">
              Quản lý tin tức
            </h2>
            <p className="mt-3 text-neutral-600">
              Thêm, sửa, xóa và ẩn hiện bài viết trên website.
            </p>
          </Link>

          <Link
            href="/admin/careers"
            className="rounded-[2rem] bg-white p-8 shadow-sm transition hover:-translate-y-1 hover:shadow-xl"
          >
            <h2 className="text-2xl font-black text-neutral-950">
              Quản lý tuyển dụng
            </h2>
            <p className="mt-3 text-neutral-600">
              Thêm, sửa, xóa và ẩn hiện các vị trí tuyển dụng.
            </p>
          </Link>
        </div>
      </div>
    </main>
  );
}