"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Eye,
  EyeOff,
  Factory,
  LockKeyhole,
  Newspaper,
  ShieldCheck,
  Shirt,
  Sparkles,
  Users,
  Zap,
} from "lucide-react";

const features = [
  {
    title: "Sản phẩm",
    description: "Quản lý catalogue, chất liệu, màu sắc và ảnh sản phẩm.",
    icon: Shirt,
  },
  {
    title: "Công ty",
    description: "Cập nhật slogan, hotline, Zalo, email và thông tin liên hệ.",
    icon: Factory,
  },
  {
    title: "Tin tức",
    description: "Đăng bài viết, hoạt động công ty và nội dung SEO.",
    icon: Newspaper,
  },
  {
    title: "Ứng viên",
    description: "Xem hồ sơ ứng tuyển, CV và trạng thái xử lý.",
    icon: Users,
  },
];

export default function AdminLoginPage() {
  const router = useRouter();
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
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
      alert("Đăng nhập thất bại. Vui lòng thử lại.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="relative h-dvh overflow-hidden bg-neutral-950 text-white">
      <img
        src="/images/admin-login-bg.webp"
        alt=""
        className="absolute inset-0 h-full w-full object-cover"
      />

      <div className="absolute inset-0 bg-gradient-to-r from-[#020617] via-[#07112a]/90 to-[#020617]/45" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_72%_45%,rgba(139,92,246,0.42),transparent_28%),radial-gradient(circle_at_25%_22%,rgba(14,165,233,0.25),transparent_28%)]" />
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.035)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.035)_1px,transparent_1px)] bg-[size:46px_46px]" />

      <motion.div
        animate={{ y: [0, -18, 0], rotate: [0, 2, 0] }}
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
        className="absolute right-[7%] top-[18%] hidden rounded-[2rem] border border-white/10 bg-white/10 p-5 shadow-2xl backdrop-blur-xl lg:block [@media(max-height:720px)]:hidden"
      >
        <p className="text-xs font-black uppercase tracking-[0.3em] text-white/60">
          Apparel
        </p>
        <div className="mx-auto mt-5 h-28 w-20 rounded-b-3xl rounded-t-[4rem] bg-white/20" />
      </motion.div>

      <motion.div
        animate={{ y: [0, 16, 0], rotate: [0, -2, 0] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-[13%] right-[12%] hidden rounded-[2rem] border border-white/10 bg-white/10 p-5 shadow-2xl backdrop-blur-xl lg:block [@media(max-height:720px)]:hidden"
      >
        <p className="text-xs font-black uppercase tracking-[0.3em] text-white/60">
          QC Flow
        </p>
        <div className="mt-5 flex gap-2">
          <div className="h-10 w-10 rounded-full bg-white/80" />
          <div className="h-10 w-10 rounded-full bg-white/45" />
          <div className="h-10 w-10 rounded-full bg-white/20" />
        </div>
      </motion.div>

      <div className="relative z-10 flex h-full flex-col">
        <header className="flex h-16 shrink-0 items-center justify-between px-5 pl-16 sm:px-8 sm:pl-8 lg:h-20 lg:px-10">
          <a href="/" className="flex min-w-0 items-center gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-white/10 shadow-xl backdrop-blur-xl">
              <Shirt size={22} />
            </div>

            <span className="truncate text-sm font-black uppercase tracking-[0.38em] sm:text-lg">
              KHANHTHINH
            </span>
          </a>

          <div className="hidden items-center gap-2 text-sm font-semibold text-white/70 sm:flex">
            <ShieldCheck size={18} />
            Bảo mật & quản trị
          </div>
        </header>

        <section className="grid flex-1 items-center gap-8 px-5 pb-5 sm:px-8 lg:grid-cols-[0.9fr_1.1fr] lg:px-10 [@media(max-height:720px)]:grid-cols-1 [@media(max-height:720px)]:justify-items-center">
          <motion.div
            initial={{ opacity: 0, x: -28 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.75 }}
            className="hidden max-w-xl lg:block [@media(max-height:720px)]:hidden"
          >
            <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-2 text-xs font-black uppercase tracking-[0.28em] text-white/75 backdrop-blur-xl">
              <Sparkles size={15} />
              Apparel Admin
            </div>

            <h1 className="mt-8 text-5xl font-black leading-tight tracking-tight xl:text-6xl">
              Quản trị website may mặc hiện đại.
            </h1>

            <div className="mt-6 h-1 w-24 rounded-full bg-gradient-to-r from-violet-400 to-sky-400" />

            <p className="mt-8 max-w-lg text-lg leading-8 text-white/72">
              Một khu vực riêng để quản lý thông tin công ty, sản phẩm, tin tức,
              tuyển dụng và hồ sơ ứng viên.
            </p>

            <div className="mt-10 grid grid-cols-2 gap-4">
              {features.map((item, index) => {
                const Icon = item.icon;

                return (
                  <motion.div
                    key={item.title}
                    animate={{ y: [0, index % 2 === 0 ? -8 : 8, 0] }}
                    transition={{
                      duration: 5.5 + index * 0.35,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                    className={`rounded-[2rem] p-5 shadow-2xl backdrop-blur-xl ${
                      index === 0 || index === 3
                        ? "bg-white text-neutral-950"
                        : "border border-white/10 bg-white/10 text-white"
                    }`}
                  >
                    <Icon size={26} />

                    <h2 className="mt-5 text-2xl font-black">{item.title}</h2>

                    <p
                      className={`mt-2 text-sm leading-6 ${
                        index === 0 || index === 3
                          ? "text-neutral-600"
                          : "text-white/55"
                      }`}
                    >
                      {item.description}
                    </p>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 24 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.1 }}
            className="mx-auto w-full max-w-[520px] [@media(max-height:720px)]:max-w-[420px]"
          >
            <div className="relative overflow-hidden rounded-[2rem] border border-white/15 bg-white/10 p-6 shadow-2xl backdrop-blur-2xl sm:p-8 md:rounded-[2.5rem] md:p-10 [@media(max-height:720px)]:p-6">
              <div className="absolute right-0 top-0 h-52 w-52 rounded-full bg-sky-400/20 blur-3xl" />
              <div className="absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-violet-500/20 blur-3xl" />

              <div className="relative">
                <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-[1.7rem] bg-gradient-to-br from-violet-400 to-sky-400 shadow-2xl [@media(max-height:720px)]:h-14 [@media(max-height:720px)]:w-14 [@media(max-height:720px)]:rounded-2xl">
                  <LockKeyhole size={32} className="[@media(max-height:720px)]:h-6 [@media(max-height:720px)]:w-6" />
                </div>

                <div className="mt-8 text-center [@media(max-height:720px)]:mt-5">
                  <p className="text-xs font-black uppercase tracking-[0.35em] text-white/55">
                    Admin Login
                  </p>

                  <h1 className="mt-4 truncate text-[clamp(1.75rem,5vw,3.25rem)] font-black uppercase tracking-[0.28em] [@media(max-height:720px)]:mt-3 [@media(max-height:720px)]:text-3xl">
                    KHANHTHINH
                  </h1>

                  <p className="mt-4 text-base text-white/65 [@media(max-height:720px)]:hidden">
                    Đăng nhập để tiếp tục quản lý website
                  </p>
                </div>

                <div className="mt-7 grid grid-cols-3 gap-3 [@media(max-height:720px)]:mt-5">
                  <div className="rounded-2xl bg-white/10 p-3 text-center">
                    <Shirt size={19} className="mx-auto" />
                    <p className="mt-2 text-xs font-bold">Sản phẩm</p>
                  </div>

                  <div className="rounded-2xl bg-white/10 p-3 text-center">
                    <ShieldCheck size={19} className="mx-auto" />
                    <p className="mt-2 text-xs font-bold">Bảo mật</p>
                  </div>

                  <div className="rounded-2xl bg-white/10 p-3 text-center">
                    <Zap size={19} className="mx-auto" />
                    <p className="mt-2 text-xs font-bold">Tối ưu</p>
                  </div>
                </div>

                <form onSubmit={handleSubmit} className="mt-8 [@media(max-height:720px)]:mt-5">
                  <label className="text-sm font-bold text-white">Mật khẩu</label>

                  <div className="mt-3 flex items-center rounded-2xl border border-white/20 bg-white/10 px-4 py-1.5 backdrop-blur-xl transition focus-within:border-sky-300 [@media(max-height:720px)]:py-1">
                    <LockKeyhole size={20} className="text-white/55" />

                    <input
                      type={showPassword ? "text" : "password"}
                      value={password}
                      onChange={(event) => setPassword(event.target.value)}
                      required
                      placeholder="Nhập mật khẩu"
                      className="min-w-0 flex-1 bg-transparent px-4 py-3 text-white outline-none placeholder:text-white/45 [@media(max-height:720px)]:py-2.5"
                    />

                    <button
                      type="button"
                      onClick={() => setShowPassword((value) => !value)}
                      className="text-white/60 hover:text-white"
                    >
                      {showPassword ? <EyeOff size={21} /> : <Eye size={21} />}
                    </button>
                  </div>

                  <button
                    type="submit"
                    disabled={loading}
                    className="mt-5 flex w-full items-center justify-center gap-3 rounded-2xl bg-gradient-to-r from-violet-500 to-sky-500 px-6 py-4 text-base font-black text-white shadow-2xl transition hover:scale-[1.01] disabled:cursor-not-allowed disabled:opacity-60 [@media(max-height:720px)]:mt-4 [@media(max-height:720px)]:py-3"
                  >
                    {loading ? "Đang đăng nhập..." : "Đăng nhập"}
                    <ArrowRight size={21} />
                  </button>
                </form>

                <div className="mt-6 border-t border-white/10 pt-5 [@media(max-height:720px)]:hidden">
                  <div className="flex items-center justify-center gap-3 text-sm text-white/60">
                    <ShieldCheck size={18} />
                    Hệ thống được bảo vệ bằng phiên đăng nhập riêng
                  </div>
                </div>

                <a
                  href="/"
                  className="mt-5 flex justify-center text-sm font-semibold text-white/60 hover:text-white [@media(max-height:720px)]:mt-4"
                >
                  ← Quay lại website
                </a>
              </div>
            </div>
          </motion.div>
        </section>
      </div>
    </main>
  );
}