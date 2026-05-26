import Link from "next/link";
import { redirect } from "next/navigation";
import {
  BriefcaseBusiness,
  Building2,
  Inbox,
  Newspaper,
  Package,
  Users,
} from "lucide-react";
import { isAdminAuthenticated } from "@/lib/admin-auth";
import { getAdminDashboardStats } from "@/services/adminDashboardService";
import { AdminShell } from "@/components/admin/AdminShell";

export const dynamic = "force-dynamic";

const menuCards = [
  {
    title: "Thông tin công ty",
    href: "/admin/company",
    description: "Cập nhật tên công ty, nội dung trang chủ và thông tin liên hệ.",
    icon: Building2,
  },
  {
    title: "Quản lý sản phẩm",
    href: "/admin/products",
    description: "Thêm, sửa, xóa và ẩn hiện sản phẩm giới thiệu trên website.",
    icon: Package,
  },
  {
    title: "Quản lý tin tức",
    href: "/admin/news",
    description: "Thêm, sửa, xóa và ẩn hiện bài viết trên website.",
    icon: Newspaper,
  },
  {
    title: "Quản lý tuyển dụng",
    href: "/admin/careers",
    description: "Thêm, sửa, xóa và ẩn hiện các vị trí tuyển dụng.",
    icon: BriefcaseBusiness,
  },
  {
    title: "Liên hệ khách hàng",
    href: "/admin/contacts",
    description: "Xem và cập nhật trạng thái khách hàng, đối tác gửi form liên hệ.",
    icon: Inbox,
  },
  {
    title: "Hồ sơ ứng tuyển",
    href: "/admin/applications",
    description: "Xem ứng viên, CV và cập nhật trạng thái tuyển dụng.",
    icon: Users,
  },
];

export default async function AdminPage() {
  const isAdmin = await isAdminAuthenticated();

  if (!isAdmin) {
    redirect("/admin/login");
  }

  const stats = await getAdminDashboardStats();

  const statCards = [
    { label: "Liên hệ", value: stats.contactsTotal, sub: `${stats.contactsNew} liên hệ mới` },
    { label: "Ứng viên", value: stats.applicationsTotal, sub: `${stats.applicationsNew} hồ sơ mới` },
    { label: "Sản phẩm", value: stats.productsTotal, sub: `${stats.productsActive} đang hiển thị` },
    { label: "Bài viết", value: stats.newsTotal, sub: `${stats.newsPublished} đang hiển thị` },
    { label: "Tuyển dụng", value: stats.careersTotal, sub: `${stats.careersActive} đang hiển thị` },
  ];

  return (
    <AdminShell
      eyebrow="Dashboard"
      title="Quản trị website"
      description="Theo dõi dữ liệu, cập nhật nội dung công ty, sản phẩm, tin tức, tuyển dụng, liên hệ và hồ sơ ứng viên."
    >
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-5">
        {statCards.map((card) => (
          <div
            key={card.label}
            className="rounded-[1.5rem] border border-neutral-200 bg-white p-5 shadow-sm sm:rounded-[2rem] sm:p-6"
          >
            <p className="text-sm font-semibold text-neutral-500">{card.label}</p>
            <div className="mt-3 text-3xl font-black text-neutral-950 sm:text-4xl">
              {card.value}
            </div>
            <p className="mt-2 text-sm text-neutral-600">{card.sub}</p>
          </div>
        ))}
      </div>

      <div className="mt-5 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {menuCards.map((card) => {
          const Icon = card.icon;

          return (
            <Link
              key={card.href}
              href={card.href}
              className="group rounded-[1.5rem] border border-neutral-200 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-xl sm:rounded-[2rem] sm:p-7"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-neutral-950 text-white transition group-hover:scale-110">
                <Icon size={22} />
              </div>

              <h2 className="mt-5 text-xl font-black text-neutral-950 sm:text-2xl">
                {card.title}
              </h2>

              <p className="mt-3 text-sm leading-7 text-neutral-600 sm:text-base">
                {card.description}
              </p>
            </Link>
          );
        })}
      </div>
    </AdminShell>
  );
}