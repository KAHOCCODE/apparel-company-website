import Link from "next/link";
import { AdminLogoutButton } from "@/components/admin/AdminLogoutButton";

const adminMenu = [
  {
    label: "Dashboard",
    href: "/admin",
  },
  {
    label: "Thông tin công ty",
    href: "/admin/company",
  },
  {
    label: "Sản phẩm",
    href: "/admin/products",
  },
  {
    label: "Tin tức",
    href: "/admin/news",
  },
  {
    label: "Tuyển dụng",
    href: "/admin/careers",
  },
  {
    label: "Liên hệ",
    href: "/admin/contacts",
  },
  {
    label: "Ứng viên",
    href: "/admin/applications",
  },
];

export function AdminNav() {
  return (
    <div className="mb-10 rounded-[2rem] bg-white p-4 shadow-sm">
      <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
        <div className="flex flex-wrap gap-2">
          {adminMenu.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="rounded-full bg-neutral-100 px-4 py-2 text-sm font-semibold text-neutral-700 transition hover:bg-neutral-950 hover:text-white"
            >
              {item.label}
            </Link>
          ))}
        </div>

        <AdminLogoutButton />
      </div>
    </div>
  );
}