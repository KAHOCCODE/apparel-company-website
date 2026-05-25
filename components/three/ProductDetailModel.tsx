"use client";

import dynamic from "next/dynamic";

const ProductModelViewer = dynamic(
  () =>
    import("@/components/three/ProductModelViewer").then(
      (mod) => mod.ProductModelViewer
    ),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-[520px] items-center justify-center rounded-[2rem] bg-neutral-950 text-sm text-neutral-400">
        Đang tải mô hình 3D...
      </div>
    ),
  }
);

export function ProductDetailModel() {
  return (
    <div className="min-h-[520px] overflow-hidden rounded-[2rem] bg-neutral-950 shadow-2xl">
      <ProductModelViewer />
    </div>
  );
}