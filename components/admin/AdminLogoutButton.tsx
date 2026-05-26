"use client";

import { useRouter } from "next/navigation";

export function AdminLogoutButton() {
  const router = useRouter();

  async function handleLogout() {
    await fetch("/api/admin/logout", {
      method: "POST",
    });

    router.push("/admin/login");
    router.refresh();
  }

  return (
    <button
      type="button"
      onClick={handleLogout}
      className="w-full rounded-2xl bg-white px-4 py-3 text-xs font-bold text-neutral-950 transition hover:bg-neutral-200 lg:text-sm"
    >
      Đăng xuất
    </button>
  );
}