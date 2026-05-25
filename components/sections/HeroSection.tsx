"use client";

import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/Button";
import { companyStats } from "@/data/site-data";

const ProductModelViewer = dynamic(
  () =>
    import("@/components/three/ProductModelViewer").then(
      (mod) => mod.ProductModelViewer
    ),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-[420px] w-full items-center justify-center text-sm text-neutral-400">
        Đang tải mô hình 3D...
      </div>
    ),
  }
);

export function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-[#f5f1ea] px-6 pb-20 pt-36">
      <motion.div
        animate={{ scale: [1, 1.1, 1], x: [0, 20, 0] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        className="absolute left-0 top-0 h-72 w-72 rounded-full bg-white/70 blur-3xl"
      />

      <motion.div
        animate={{ scale: [1, 1.15, 1], y: [0, -20, 0] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-0 right-0 h-96 w-96 rounded-full bg-neutral-300/40 blur-3xl"
      />

      <div className="relative mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2">
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <p className="mb-5 inline-flex rounded-full border border-neutral-300 bg-white/70 px-4 py-2 text-sm font-medium text-neutral-700">
            Doanh nghiệp may mặc thế hệ mới
          </p>

          <h1 className="max-w-3xl text-5xl font-black leading-tight tracking-tight text-neutral-950 md:text-7xl">
            Định hình tương lai ngành may mặc bằng công nghệ và thiết kế.
          </h1>

          <p className="mt-6 max-w-xl text-lg leading-8 text-neutral-700">
            FABRIX giới thiệu năng lực sản xuất, sản phẩm mẫu, quy trình công nghệ,
            tuyển dụng và kênh liên hệ dành cho đối tác, khách hàng và ứng viên.
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <Button href="/san-pham">Xem sản phẩm mẫu</Button>
            <Button href="/nang-luc-san-xuat" variant="secondary">
              Năng lực sản xuất
            </Button>
          </div>

          <div className="mt-12 grid grid-cols-2 gap-5 md:grid-cols-4">
            {companyStats.map((item, index) => (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2 + index * 0.1 }}
              >
                <div className="text-3xl font-black text-neutral-950">
                  {item.value}
                </div>
                <div className="mt-1 text-sm text-neutral-600">
                  {item.label}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.92, rotate: -2 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ duration: 0.9, delay: 0.2 }}
          className="relative"
        >
          <div className="aspect-square rounded-[3rem] bg-neutral-950 p-6 shadow-2xl">
            <div className="relative flex h-full flex-col items-center justify-center overflow-hidden rounded-[2.3rem] border border-white/10 bg-gradient-to-br from-neutral-900 to-neutral-800 text-white">
              <div className="h-[360px] w-full px-5 pt-5">
                <ProductModelViewer />
              </div>
              <p className="text-sm uppercase tracking-[0.35em] text-neutral-400">
                3D Product Preview
              </p>
              <h2 className="mt-3 text-3xl font-black">Polo Uniform</h2>
              <p className="mt-3 max-w-xs text-center text-sm leading-6 text-neutral-400">
                Khu vực này sau sẽ thay bằng mô hình áo 3D xoay 360 độ.
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}