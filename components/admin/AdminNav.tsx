"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import {
  BriefcaseBusiness,
  Building2,
  ChevronDown,
  Inbox,
  LayoutDashboard,
  Menu,
  Newspaper,
  Package,
  Users,
  X,
} from "lucide-react";
import { AdminLogoutButton } from "@/components/admin/AdminLogoutButton";

const adminMenu = [
  { label: "Dashboard", href: "/admin", icon: LayoutDashboard },
  { label: "Công ty", href: "/admin/company", icon: Building2 },
  { label: "Sản phẩm", href: "/admin/products", icon: Package },
  { label: "Tin tức", href: "/admin/news", icon: Newspaper },
  { label: "Tuyển dụng", href: "/admin/careers", icon: BriefcaseBusiness },
  { label: "Liên hệ", href: "/admin/contacts", icon: Inbox },
  { label: "Ứng viên", href: "/admin/applications", icon: Users },
];

export function AdminNav() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  const currentPage =
    adminMenu.find((item) =>
      item.href === "/admin"
        ? pathname === "/admin"
        : pathname.startsWith(item.href)
    ) || adminMenu[0];

  return (
    <aside className="rounded-[1.5rem] bg-neutral-950 p-3 text-white shadow-2xl lg:sticky lg:top-6 lg:h-fit lg:rounded-[2rem] lg:p-4">
      <div className="flex items-center justify-between gap-3 lg:block">
        <div className="min-w-0 px-2 py-2 lg:px-3 lg:py-4">
          <div className="text-lg font-black tracking-tight lg:text-2xl">
            Admin
          </div>

          <p className="mt-1 truncate text-xs text-neutral-400 lg:text-sm">
            {currentPage.label}
          </p>
        </div>

        <button
          type="button"
          onClick={() => setOpen((value) => !value)}
          className="flex shrink-0 items-center gap-2 rounded-2xl bg-white px-3 py-2.5 text-xs font-bold text-neutral-950 lg:hidden"
        >
          {open ? <X size={16} /> : <Menu size={16} />}
          Menu
        </button>
      </div>

      <nav
        className={`mt-3 ${
          open ? "grid" : "hidden"
        } grid-cols-2 gap-2 sm:grid-cols-3 lg:mt-4 lg:block lg:space-y-2`}
      >
        {adminMenu.map((item) => {
          const Icon = item.icon;
          const isActive =
            item.href === "/admin"
              ? pathname === "/admin"
              : pathname.startsWith(item.href);

          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
              className={`flex items-center gap-2 rounded-2xl px-3 py-3 text-xs font-bold transition lg:w-full lg:gap-3 lg:px-4 lg:text-sm ${
                isActive
                  ? "bg-white text-neutral-950"
                  : "bg-white/5 text-neutral-300 hover:bg-white/10 hover:text-white"
              }`}
            >
              <Icon size={17} />
              <span className="truncate">{item.label}</span>
            </Link>
          );
        })}
      </nav>

      <div className="mt-4 hidden border-t border-white/10 pt-4 lg:block">
        <AdminLogoutButton />
      </div>

      <div className={`${open ? "block" : "hidden"} mt-3 lg:hidden`}>
        <AdminLogoutButton />
      </div>
    </aside>
  );
}