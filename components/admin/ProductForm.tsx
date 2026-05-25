"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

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

export function ProductForm() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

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
      const response = await fetch("/api/admin/products", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        const result = await response.json();
        alert(result.message || "Thêm sản phẩm thất bại");
        return;
      }

      alert("Đã thêm sản phẩm");
      router.push("/admin/products");
      router.refresh();
    } catch (error) {
      console.error(error);
      alert("Thêm sản phẩm thất bại");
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
            className="mt-2 w-full rounded-2xl border border-neutral-200 px-4 py-3 outline-none focus:border-neutral-950"
          />
        </div>

        <div>
          <label className="text-sm font-semibold text-neutral-700">
            Màu sắc mẫu
          </label>
          <input
            name="colors"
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
            placeholder="Đồng phục công ty, Sự kiện"
            className="mt-2 w-full rounded-2xl border border-neutral-200 px-4 py-3 outline-none focus:border-neutral-950"
          />
          <p className="mt-2 text-xs text-neutral-500">
            Nhập nhiều mục, cách nhau bằng dấu phẩy.
          </p>
        </div>

        <label className="flex items-center gap-3 text-sm font-semibold text-neutral-700">
          <input type="checkbox" name="isFeatured" defaultChecked />
          Sản phẩm nổi bật
        </label>

        <label className="flex items-center gap-3 text-sm font-semibold text-neutral-700">
          <input type="checkbox" name="isActive" defaultChecked />
          Hiển thị sản phẩm
        </label>
      </div>

      <button
        type="submit"
        disabled={loading}
        className="mt-6 rounded-full bg-neutral-950 px-7 py-3 text-sm font-semibold text-white disabled:opacity-60"
      >
        {loading ? "Đang lưu..." : "Thêm sản phẩm"}
      </button>
    </form>
  );
}