"use client";

import type { CompanyProfile } from "@/types/company";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/Button";
import { companyStats } from "@/data/site-data";
import {
  ArrowUpRight,
  Factory,
  PackageCheck,
  Ruler,
  ShieldCheck,
  Shirt,
  Sparkles,
} from "lucide-react";

type HeroSectionProps = {
  company: CompanyProfile;
};

const capabilities = [
  {
    label: "Thiết kế mẫu",
    icon: Ruler,
  },
  {
    label: "Sản xuất",
    icon: Factory,
  },
  {
    label: "Kiểm soát QC",
    icon: ShieldCheck,
  },
  {
    label: "Đóng gói",
    icon: PackageCheck,
  },
];

export function HeroSection({ company }: HeroSectionProps) {
  return (
    <section className="relative overflow-hidden bg-[#f5f1ea] px-6 pb-20 pt-28">
      <div className="absolute inset-0 fabric-grid opacity-40" />
      <div className="absolute -left-24 top-10 h-80 w-80 rounded-full bg-white/80 blur-3xl" />
      <div className="absolute -right-24 bottom-0 h-96 w-96 rounded-full bg-neutral-300/40 blur-3xl" />

      <div className="relative mx-auto max-w-7xl">
        <div className="grid gap-10 lg:grid-cols-[1fr_0.92fr] lg:items-center">
          <motion.div
            initial={{ opacity: 0, y: 26 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="max-w-3xl"
          >
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-neutral-300 bg-white/80 px-4 py-2 text-xs font-bold uppercase tracking-[0.24em] text-neutral-700 shadow-sm">
              <Sparkles size={15} />
              {company.hero_badge}
            </div>

            <h1 className="text-[2.55rem] font-black leading-[1.05] tracking-tight text-neutral-950 md:text-5xl xl:text-[4.25rem]">
              {company.hero_title}
            </h1>

            <p className="mt-6 max-w-2xl text-base leading-8 text-neutral-700 md:text-lg">
              {company.hero_description}
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <Button href="/san-pham">Xem sản phẩm mẫu</Button>
              <Button href="/nang-luc-san-xuat" variant="secondary">
                Năng lực sản xuất
              </Button>
            </div>

            <div className="mt-10 grid grid-cols-2 gap-3 md:grid-cols-4">
              {companyStats.map((item, index) => (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.45, delay: 0.15 + index * 0.08 }}
                  className="rounded-3xl border border-neutral-200 bg-white/80 p-4 shadow-sm backdrop-blur"
                >
                  <div className="text-2xl font-black text-neutral-950 md:text-3xl">
                    {item.value}
                  </div>
                  <div className="mt-1 text-xs leading-5 text-neutral-600">
                    {item.label}
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.15 }}
            className="relative"
          >
            <div className="relative mx-auto max-w-[560px]">
              <div className="absolute -left-4 -top-4 z-0 h-28 w-28 rounded-full bg-neutral-950/10 blur-2xl" />
              <div className="absolute -bottom-6 -right-6 z-0 h-40 w-40 rounded-full bg-white/80 blur-3xl" />

              <div className="relative z-10 grid gap-4">
                <div className="grid grid-cols-[1.08fr_0.92fr] gap-4">
                  <div className="group relative min-h-[315px] overflow-hidden rounded-[2.3rem] bg-neutral-950 p-6 text-white shadow-2xl">
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,0.18),transparent_34%),radial-gradient(circle_at_80%_80%,rgba(255,255,255,0.08),transparent_30%)]" />
                    <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full border border-white/10" />
                    <div className="absolute -bottom-12 -left-12 h-56 w-56 rounded-full border border-white/10" />

                    <div className="relative flex h-full flex-col justify-between">
                      <div>
                        <p className="text-xs font-bold uppercase tracking-[0.35em] text-neutral-400">
                          Manufacturing
                        </p>

                        <h2 className="mt-4 text-3xl font-black leading-tight">
                          May mặc theo yêu cầu doanh nghiệp
                        </h2>
                      </div>

                      <div className="mt-10">
                        <div className="flex items-center gap-3">
                          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white text-neutral-950">
                            <Shirt size={23} />
                          </div>

                          <p className="text-sm leading-6 text-neutral-300">
                            Áo thun, polo, áo khoác, đồng phục và sản phẩm may riêng.
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="grid gap-4">
                    <div className="relative overflow-hidden rounded-[2rem] bg-white p-5 shadow-xl">
                      <div className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full bg-neutral-950 text-white">
                        <ArrowUpRight size={18} />
                      </div>

                      <p className="text-xs font-bold uppercase tracking-[0.28em] text-neutral-500">
                        Product
                      </p>

                      <div className="mx-auto mt-9 h-36 w-24 rounded-b-3xl rounded-t-[4.5rem] bg-neutral-950/85 shadow-2xl" />

                      <h3 className="mt-6 text-xl font-black text-neutral-950">
                        Catalogue mẫu
                      </h3>
                    </div>

                    <div className="rounded-[2rem] bg-[#dfd7ca] p-5 shadow-lg">
                      <p className="text-xs font-bold uppercase tracking-[0.28em] text-neutral-600">
                        Fabric
                      </p>

                      <div className="mt-6 grid grid-cols-3 gap-2">
                        <div className="h-16 rounded-2xl bg-white" />
                        <div className="h-16 rounded-2xl bg-neutral-400" />
                        <div className="h-16 rounded-2xl bg-neutral-950" />
                      </div>

                      <p className="mt-5 text-sm font-semibold text-neutral-800">
                        Chất liệu, màu sắc, form dáng tùy chỉnh.
                      </p>
                    </div>
                  </div>
                </div>

                <div className="grid gap-4 md:grid-cols-4">
                  {capabilities.map((item) => {
                    const Icon = item.icon;

                    return (
                      <div
                        key={item.label}
                        className="rounded-[1.5rem] border border-neutral-200 bg-white/85 p-4 shadow-sm backdrop-blur transition hover:-translate-y-1 hover:shadow-xl"
                      >
                        <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-neutral-950 text-white">
                          <Icon size={18} />
                        </div>

                        <p className="mt-4 text-sm font-black text-neutral-950">
                          {item.label}
                        </p>
                      </div>
                    );
                  })}
                </div>

                <div className="rounded-[2rem] border border-neutral-200 bg-white/85 p-5 shadow-sm backdrop-blur">
                  <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
                    <div>
                      <p className="text-xs font-bold uppercase tracking-[0.28em] text-neutral-500">
                        Production Flow
                      </p>
                      <h3 className="mt-2 text-2xl font-black text-neutral-950">
                        Từ mẫu thử đến sản xuất hàng loạt
                      </h3>
                    </div>

                    <div className="flex items-center gap-2 text-sm font-semibold text-neutral-600">
                      <span className="h-2 w-2 rounded-full bg-neutral-950" />
                      Quy trình rõ ràng
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}