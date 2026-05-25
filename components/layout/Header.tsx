"use client";

import Link from "next/link";
import { Menu, X } from "lucide-react";
import { useState } from "react";
import { usePathname } from "next/navigation";

const menuItems = [
  { label: "Trang chủ", href: "/" },
  { label: "Về chúng tôi", href: "/ve-chung-toi" },
  { label: "Sản phẩm", href: "/san-pham" },
  { label: "Công nghệ", href: "/cong-nghe" },
  { label: "Tin tức", href: "/tin-tuc" },
  { label: "Tuyển dụng", href: "/tuyen-dung" },
  { label: "Liên hệ", href: "/lien-he" },
];

type HeaderProps = {
  logoText: string;
};

export function Header({ logoText }: HeaderProps) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  return (
    <header className="fixed left-0 top-0 z-50 w-full border-b border-neutral-200/70 bg-white/80 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        <Link
          href="/"
          className="text-xl font-black tracking-tight text-neutral-950"
          onClick={() => setOpen(false)}
        >
          {logoText}
        </Link>

        <nav className="hidden items-center gap-7 text-sm font-medium text-neutral-700 lg:flex">
          {menuItems.map((item) => {
            const active = pathname === item.href;

            return (
              <Link
                key={item.href}
                href={item.href}
                className={
                  active
                    ? "text-neutral-950"
                    : "transition hover:text-neutral-950"
                }
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden lg:block">
          <Link
            href="/lien-he"
            className="rounded-full bg-neutral-950 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-neutral-800"
          >
            Liên hệ tư vấn
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setOpen((value) => !value)}
          className="flex h-11 w-11 items-center justify-center rounded-full border border-neutral-200 bg-white lg:hidden"
          aria-label="Mở menu"
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {open && (
        <div className="border-t border-neutral-200 bg-white px-6 py-5 lg:hidden">
          <nav className="flex flex-col gap-2">
            {menuItems.map((item) => {
              const active = pathname === item.href;

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className={
                    active
                      ? "rounded-2xl bg-neutral-950 px-4 py-3 text-sm font-semibold text-white"
                      : "rounded-2xl px-4 py-3 text-sm font-semibold text-neutral-700 hover:bg-neutral-100"
                  }
                >
                  {item.label}
                </Link>
              );
            })}

            <Link
              href="/lien-he"
              onClick={() => setOpen(false)}
              className="mt-3 rounded-2xl bg-neutral-950 px-4 py-3 text-center text-sm font-semibold text-white"
            >
              Liên hệ tư vấn
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}