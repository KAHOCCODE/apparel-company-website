"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import type { Product } from "@/types/product";

type ProductFormProps = {
  initialData?: Product;
};

function createSlug(text: string) {
  return text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/đ/g, "d")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function splitTextList(value: string) {
  return value
    .split(",")
    .map((item) => item.trim())
    .filter(Boolean);
}

export function ProductForm({ initialData }: ProductFormProps) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  const isEditMode = Boolean(initialData);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);

    const formData = new FormData(event.currentTarget);

    const name = String(formData.get("name") || "");
    const slugInput = String(formData.get("slug") || "");
    const slug = slugInput || createSlug(name);

    const payload = {
      name,
      slug,
      category: String(formData.get("category") || ""),
      material: String(formData.get("material") || ""),
      description: String(formData.get("description") || ""),
      colors: splitTextList(String(formData.get("colors") || "")),
      applications: splitTextList(String(formData.get("applications") || "")),
      isFeatured: formData.get("isFeatured") === "on",
      isActive: formData.get("isActive") === "on",
    };

    try {
      const response = await fetch(
        isEditMode
          ? `/api/admin/products/${initialData?.id}`
          : "/api/admin/products",
        {
          method: isEditMode ? "PATCH" : "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(payload),
        }
      );

      if (!response.ok) {
        const result = await response.json();
        alert(result.message || "Lưu sản phẩm thất bại");
        return;
      }

      alert(isEditMode ? "Đã cập nhật sản phẩm" : "Đã thêm sản phẩm");
      router.push("/admin/products");
      router.refresh();
    } catch (error) {
      console.error(error);
      alert("Lưu sản phẩm thất bại");
    } finally {
      setLoading(false);
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-[2rem] bg-white p-8 shadow-sm"
    >
      <div className="grid gap-5 md:grid-cols-2">
        <div>
          <label className="text-sm font-semibold text-neutral-700">
            Tên sản phẩm
          </label>
          <input
            name="name"
            required
            defaultValue={initialData?.name || ""}
            className="mt-2 w-full rounded-2xl border border-neutral-200 px-4 py-3 outline-none focus:border-neutral-950"
          />
        </div>

        <div>
          <label className="text-sm font-semibold text-neutral-700">
            Slug
          </label>
          <input
            name="slug"
            placeholder="Tự tạo nếu để trống"
            defaultValue={initialData?.slug || ""}
            className="mt-2 w-full rounded-2xl border border-neutral-200 px-4 py-3 outline-none focus:border-neutral-950"
          />
        </div>

        <div>
          <label className="text-sm font-semibold text-neutral-700">
            Danh mục
          </label>
          <input
            name="category"
            required
            defaultValue={initialData?.category || ""}
            placeholder="Ví dụ: Đồng phục công ty"
            className="mt-2 w-full rounded-2xl border border-neutral-200 px-4 py-3 outline-none focus:border-neutral-950"
          />
        </div>

        <div>
          <label className="text-sm font-semibold text-neutral-700">
            Chất liệu
          </label>
          <input
            name="material"
            required
            defaultValue={initialData?.material || ""}
            placeholder="Ví dụ: Cotton, poly, spandex"
            className="mt-2 w-full rounded-2xl border border-neutral-200 px-4 py-3 outline-none focus:border-neutral-950"
          />
        </div>

        <div className="md:col-span-2">
          <label className="text-sm font-semibold text-neutral-700">
            Mô tả
          </label>
          <textarea
            name="description"
            required
            rows={5}
            defaultValue={initialData?.description || ""}
            className="mt-2 w-full rounded-2xl border border-neutral-200 px-4 py-3 outline-none focus:border-neutral-950"
          />
        </div>

        <div>
          <label className="text-sm font-semibold text-neutral-700">
            Màu sắc mẫu
          </label>
          <input
            name="colors"
            defaultValue={initialData?.colors?.join(", ") || ""}
            placeholder="Trắng, Đen, Xanh navy"
            className="mt-2 w-full rounded-2xl border border-neutral-200 px-4 py-3 outline-none focus:border-neutral-950"
          />
          <p className="mt-2 text-xs text-neutral-500">
            Nhập nhiều mục, cách nhau bằng dấu phẩy.
          </p>
        </div>

        <div>
          <label className="text-sm font-semibold text-neutral-700">
            Ứng dụng
          </label>
          <input
            name="applications"
            defaultValue={initialData?.applications?.join(", ") || ""}
            placeholder="Đồng phục công ty, Sự kiện"
            className="mt-2 w-full rounded-2xl border border-neutral-200 px-4 py-3 outline-none focus:border-neutral-950"
          />
          <p className="mt-2 text-xs text-neutral-500">
            Nhập nhiều mục, cách nhau bằng dấu phẩy.
          </p>
        </div>

        <label className="flex items-center gap-3 text-sm font-semibold text-neutral-700">
          <input
            type="checkbox"
            name="isFeatured"
            defaultChecked={initialData?.is_featured ?? true}
          />
          Sản phẩm nổi bật
        </label>

        <label className="flex items-center gap-3 text-sm font-semibold text-neutral-700">
          <input
            type="checkbox"
            name="isActive"
            defaultChecked={initialData?.is_active ?? true}
          />
          Hiển thị sản phẩm
        </label>
      </div>

      <button
        type="submit"
        disabled={loading}
        className="mt-6 rounded-full bg-neutral-950 px-7 py-3 text-sm font-semibold text-white disabled:opacity-60"
      >
        {loading
          ? "Đang lưu..."
          : isEditMode
            ? "Cập nhật sản phẩm"
            : "Thêm sản phẩm"}
      </button>
    </form>
  );
}