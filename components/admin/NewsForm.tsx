"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import type { NewsPost } from "@/types/news";

type NewsFormProps = {
  initialData?: NewsPost;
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

export function NewsForm({ initialData }: NewsFormProps) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const isEditMode = Boolean(initialData);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);

    const formData = new FormData(event.currentTarget);

    const title = String(formData.get("title") || "");
    const slugInput = String(formData.get("slug") || "");
    const slug = slugInput || createSlug(title);

    const payload = {
      title,
      slug,
      category: String(formData.get("category") || ""),
      excerpt: String(formData.get("excerpt") || ""),
      content: String(formData.get("content") || ""),
      isFeatured: formData.get("isFeatured") === "on",
      isPublished: formData.get("isPublished") === "on",
    };

    try {
      const response = await fetch(
        isEditMode ? `/api/admin/news/${initialData?.id}` : "/api/admin/news",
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
        alert(result.message || "Lưu bài viết thất bại");
        return;
      }

      alert(isEditMode ? "Đã cập nhật bài viết" : "Đã thêm bài viết");
      router.push("/admin/news");
      router.refresh();
    } catch (error) {
      console.error(error);
      alert("Lưu bài viết thất bại");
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
            Tiêu đề
          </label>
          <input
            name="title"
            required
            defaultValue={initialData?.title || ""}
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

        <div className="md:col-span-2">
          <label className="text-sm font-semibold text-neutral-700">
            Danh mục
          </label>
          <input
            name="category"
            required
            defaultValue={initialData?.category || ""}
            placeholder="Ví dụ: Công nghệ, Tuyển dụng, Sản phẩm"
            className="mt-2 w-full rounded-2xl border border-neutral-200 px-4 py-3 outline-none focus:border-neutral-950"
          />
        </div>

        <div className="md:col-span-2">
          <label className="text-sm font-semibold text-neutral-700">
            Tóm tắt
          </label>
          <textarea
            name="excerpt"
            required
            rows={3}
            defaultValue={initialData?.excerpt || ""}
            className="mt-2 w-full rounded-2xl border border-neutral-200 px-4 py-3 outline-none focus:border-neutral-950"
          />
        </div>

        <div className="md:col-span-2">
          <label className="text-sm font-semibold text-neutral-700">
            Nội dung
          </label>
          <textarea
            name="content"
            required
            rows={12}
            defaultValue={initialData?.content || ""}
            className="mt-2 w-full rounded-2xl border border-neutral-200 px-4 py-3 leading-7 outline-none focus:border-neutral-950"
          />
        </div>

        <label className="flex items-center gap-3 text-sm font-semibold text-neutral-700">
          <input
            type="checkbox"
            name="isFeatured"
            defaultChecked={initialData?.is_featured ?? true}
          />
          Bài viết nổi bật
        </label>

        <label className="flex items-center gap-3 text-sm font-semibold text-neutral-700">
          <input
            type="checkbox"
            name="isPublished"
            defaultChecked={initialData?.is_published ?? true}
          />
          Hiển thị bài viết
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
            ? "Cập nhật bài viết"
            : "Thêm bài viết"}
      </button>
    </form>
  );
}