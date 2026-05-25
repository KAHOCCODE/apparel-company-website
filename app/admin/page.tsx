import { AdminNav } from "@/components/admin/AdminNav";
import Link from "next/link";
import { redirect } from "next/navigation";
import { isAdminAuthenticated } from "@/lib/admin-auth";
import { AdminLogoutButton } from "@/components/admin/AdminLogoutButton";
import { getAdminDashboardStats } from "@/services/adminDashboardService";

export const dynamic = "force-dynamic";

export default async function AdminPage() {
  const isAdmin = await isAdminAuthenticated();

  if (!isAdmin) {
    redirect("/admin/login");
  }

  const stats = await getAdminDashboardStats();

  const statCards = [
    {
      label: "Tổng liên hệ",
      value: stats.contactsTotal,
      sub: `${stats.contactsNew} liên hệ mới`,
    },
    {
      label: "Hồ sơ ứng tuyển",
      value: stats.applicationsTotal,
      sub: `${stats.applicationsNew} hồ sơ mới`,
    },
    {
      label: "Sản phẩm",
      value: stats.productsTotal,
      sub: `${stats.productsActive} đang hiển thị`,
    },
    {
      label: "Bài viết",
      value: stats.newsTotal,
      sub: `${stats.newsPublished} đang hiển thị`,
    },
    {
      label: "Tin tuyển dụng",
      value: stats.careersTotal,
      sub: `${stats.careersActive} đang hiển thị`,
    },
  ];

  const menuCards = [
    {
      title: "Thông tin công ty",
      href: "/admin/company",
      description: "Cập nhật tên công ty, nội dung trang chủ và thông tin liên hệ.",
    },
    {
      title: "Liên hệ khách hàng",
      href: "/admin/contacts",
      description: "Xem và cập nhật trạng thái khách hàng, đối tác gửi form liên hệ.",
    },
    {
      title: "Hồ sơ ứng tuyển",
      href: "/admin/applications",
      description: "Xem ứng viên, CV và cập nhật trạng thái tuyển dụng.",
    },
    {
      title: "Quản lý sản phẩm",
      href: "/admin/products",
      description: "Thêm, sửa, xóa và ẩn hiện sản phẩm giới thiệu trên website.",
    },
    {
      title: "Quản lý tin tức",
      href: "/admin/news",
      description: "Thêm, sửa, xóa và ẩn hiện bài viết trên website.",
    },
    {
      title: "Quản lý tuyển dụng",
      href: "/admin/careers",
      description: "Thêm, sửa, xóa và ẩn hiện các vị trí tuyển dụng.",
    },
  ];

  return (
    <main className="min-h-screen bg-[#f5f1ea] px-6 pb-20 pt-36">
      <div className="mx-auto max-w-7xl">
        <AdminNav />
        <div className="flex flex-col justify-between gap-5 md:flex-row md:items-center">
          <div>
            <h1 className="text-5xl font-black text-neutral-950">
              Admin Dashboard
            </h1>

            <p className="mt-4 text-neutral-700">
              Quản lý nội dung website, liên hệ khách hàng và hồ sơ ứng tuyển.
            </p>
          </div>

        </div>

        <div className="mt-10 grid gap-5 md:grid-cols-5">
          {statCards.map((card) => (
            <div key={card.label} className="rounded-[2rem] bg-white p-6 shadow-sm">
              <p className="text-sm font-semibold text-neutral-500">
                {card.label}
              </p>

              <div className="mt-4 text-4xl font-black text-neutral-950">
                {card.value}
              </div>

              <p className="mt-2 text-sm text-neutral-600">
                {card.sub}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {menuCards.map((card) => (
            <Link
              key={card.href}
              href={card.href}
              className="rounded-[2rem] bg-white p-8 shadow-sm transition hover:-translate-y-1 hover:shadow-xl"
            >
              <h2 className="text-2xl font-black text-neutral-950">
                {card.title}
              </h2>

              <p className="mt-3 leading-7 text-neutral-600">
                {card.description}
              </p>
            </Link>
          ))}
        </div>
      </div>
    </main>
  );
}