"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import type { JobPost } from "@/types/career";

type CareerFormProps = {
  initialData?: JobPost;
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

export function CareerForm({ initialData }: CareerFormProps) {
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
      department: String(formData.get("department") || ""),
      location: String(formData.get("location") || ""),
      employmentType: String(formData.get("employmentType") || ""),
      experience: String(formData.get("experience") || ""),
      quantity: String(formData.get("quantity") || ""),
      description: String(formData.get("description") || ""),
      requirements: String(formData.get("requirements") || ""),
      benefits: String(formData.get("benefits") || ""),
      isFeatured: formData.get("isFeatured") === "on",
      isActive: formData.get("isActive") === "on",
    };

    try {
      const response = await fetch(
        isEditMode
          ? `/api/admin/careers/${initialData?.id}`
          : "/api/admin/careers",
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
        alert(result.message || "Lưu tin tuyển dụng thất bại");
        return;
      }

      alert(
        isEditMode
          ? "Đã cập nhật tin tuyển dụng"
          : "Đã thêm tin tuyển dụng"
      );

      router.push("/admin/careers");
      router.refresh();
    } catch (error) {
      console.error(error);
      alert("Lưu tin tuyển dụng thất bại");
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
            Tên vị trí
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

        <div>
          <label className="text-sm font-semibold text-neutral-700">
            Bộ phận
          </label>
          <input
            name="department"
            required
            defaultValue={initialData?.department || ""}
            placeholder="Ví dụ: Sản xuất, Kỹ thuật, QC"
            className="mt-2 w-full rounded-2xl border border-neutral-200 px-4 py-3 outline-none focus:border-neutral-950"
          />
        </div>

        <div>
          <label className="text-sm font-semibold text-neutral-700">
            Địa điểm
          </label>
          <input
            name="location"
            required
            defaultValue={initialData?.location || ""}
            placeholder="Ví dụ: Nhà máy, Văn phòng"
            className="mt-2 w-full rounded-2xl border border-neutral-200 px-4 py-3 outline-none focus:border-neutral-950"
          />
        </div>

        <div>
          <label className="text-sm font-semibold text-neutral-700">
            Hình thức
          </label>
          <input
            name="employmentType"
            required
            defaultValue={initialData?.employment_type || ""}
            placeholder="Ví dụ: Toàn thời gian"
            className="mt-2 w-full rounded-2xl border border-neutral-200 px-4 py-3 outline-none focus:border-neutral-950"
          />
        </div>

        <div>
          <label className="text-sm font-semibold text-neutral-700">
            Kinh nghiệm
          </label>
          <input
            name="experience"
            required
            defaultValue={initialData?.experience || ""}
            placeholder="Ví dụ: Không yêu cầu / Từ 1 năm"
            className="mt-2 w-full rounded-2xl border border-neutral-200 px-4 py-3 outline-none focus:border-neutral-950"
          />
        </div>

        <div className="md:col-span-2">
          <label className="text-sm font-semibold text-neutral-700">
            Số lượng
          </label>
          <input
            name="quantity"
            defaultValue={initialData?.quantity || ""}
            placeholder="Ví dụ: 02"
            className="mt-2 w-full rounded-2xl border border-neutral-200 px-4 py-3 outline-none focus:border-neutral-950"
          />
        </div>

        <div className="md:col-span-2">
          <label className="text-sm font-semibold text-neutral-700">
            Mô tả công việc
          </label>
          <textarea
            name="description"
            required
            rows={5}
            defaultValue={initialData?.description || ""}
            className="mt-2 w-full rounded-2xl border border-neutral-200 px-4 py-3 leading-7 outline-none focus:border-neutral-950"
          />
        </div>

        <div className="md:col-span-2">
          <label className="text-sm font-semibold text-neutral-700">
            Yêu cầu
          </label>
          <textarea
            name="requirements"
            required
            rows={5}
            defaultValue={initialData?.requirements || ""}
            className="mt-2 w-full rounded-2xl border border-neutral-200 px-4 py-3 leading-7 outline-none focus:border-neutral-950"
          />
        </div>

        <div className="md:col-span-2">
          <label className="text-sm font-semibold text-neutral-700">
            Quyền lợi
          </label>
          <textarea
            name="benefits"
            required
            rows={5}
            defaultValue={initialData?.benefits || ""}
            className="mt-2 w-full rounded-2xl border border-neutral-200 px-4 py-3 leading-7 outline-none focus:border-neutral-950"
          />
        </div>

        <label className="flex items-center gap-3 text-sm font-semibold text-neutral-700">
          <input
            type="checkbox"
            name="isFeatured"
            defaultChecked={initialData?.is_featured ?? true}
          />
          Vị trí nổi bật
        </label>

        <label className="flex items-center gap-3 text-sm font-semibold text-neutral-700">
          <input
            type="checkbox"
            name="isActive"
            defaultChecked={initialData?.is_active ?? true}
          />
          Hiển thị tin tuyển dụng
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
            ? "Cập nhật tin"
            : "Thêm tin"}
      </button>
    </form>
  );
}