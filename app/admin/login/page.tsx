"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function AdminLoginPage() {
  const router = useRouter();
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleLogin(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);

    try {
      const response = await fetch("/api/admin/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ password }),
      });

      if (!response.ok) {
        alert("Mật khẩu không đúng");
        return;
      }

      router.push("/admin");
      router.refresh();
    } catch (error) {
      console.error(error);
      alert("Đăng nhập thất bại");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="min-h-screen bg-[#f5f1ea] px-6 pt-36">
      <form
        onSubmit={handleLogin}
        className="mx-auto max-w-md rounded-[2rem] bg-white p-8 shadow-xl"
      >
        <h1 className="text-3xl font-black text-neutral-950">
          Đăng nhập admin
        </h1>

        <p className="mt-3 text-sm text-neutral-600">
          Nhập mật khẩu quản trị để xem liên hệ và hồ sơ ứng tuyển.
        </p>

        <div className="mt-6">
          <label className="text-sm font-semibold text-neutral-700">
            Mật khẩu
          </label>
          <input
            type="password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            className="mt-2 w-full rounded-2xl border border-neutral-200 px-4 py-3 outline-none focus:border-neutral-950"
          />
        </div>

        <button
          type="submit"
          disabled={loading}
          className="mt-6 w-full rounded-full bg-neutral-950 px-6 py-3 text-sm font-semibold text-white disabled:opacity-60"
        >
          {loading ? "Đang đăng nhập..." : "Đăng nhập"}
        </button>
      </form>
    </main>
  );
}