"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import type { CompanyProfile } from "@/types/company";

type CompanyFormProps = {
  initialData: CompanyProfile;
};

export function CompanyForm({ initialData }: CompanyFormProps) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);

    const formData = new FormData(event.currentTarget);

    const payload = {
      companyName: String(formData.get("companyName") || ""),
      logoText: String(formData.get("logoText") || ""),
      heroBadge: String(formData.get("heroBadge") || ""),
      heroTitle: String(formData.get("heroTitle") || ""),
      heroDescription: String(formData.get("heroDescription") || ""),
      shortDescription: String(formData.get("shortDescription") || ""),
      hotline: String(formData.get("hotline") || ""),
      zaloPhone: String(formData.get("zaloPhone") || ""),
      email: String(formData.get("email") || ""),
      address: String(formData.get("address") || ""),
      facebookUrl: String(formData.get("facebookUrl") || ""),
      messengerUrl: String(formData.get("messengerUrl") || ""),
      googleMapUrl: String(formData.get("googleMapUrl") || ""),
    };

    try {
      const response = await fetch("/api/admin/company", {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        const result = await response.json();
        alert(result.message || "Cập nhật thất bại");
        return;
      }

      alert("Đã cập nhật thông tin công ty");
      router.refresh();
    } catch (error) {
      console.error(error);
      alert("Cập nhật thất bại");
    } finally {
      setLoading(false);
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="admin-form-card"
    >
      <div className="grid gap-5 md:grid-cols-2">
        <div>
          <label className="text-sm font-semibold text-neutral-700">
            Tên công ty
          </label>
          <input
            name="companyName"
            required
            defaultValue={initialData.company_name}
            className="mt-2 w-full rounded-2xl border border-neutral-200 px-4 py-3 text-sm outline-none focus:border-neutral-950 sm:text-base"
          />
        </div>

        <div>
          <label className="text-sm font-semibold text-neutral-700">
            Logo chữ
          </label>
          <input
            name="logoText"
            required
            defaultValue={initialData.logo_text}
            className="mt-2 w-full rounded-2xl border border-neutral-200 px-4 py-3 text-sm outline-none focus:border-neutral-950 sm:text-base"
          />
        </div>

        <div className="md:col-span-2">
          <label className="text-sm font-semibold text-neutral-700">
            Nhãn nhỏ trang chủ
          </label>
          <input
            name="heroBadge"
            required
            defaultValue={initialData.hero_badge}
            className="mt-2 w-full rounded-2xl border border-neutral-200 px-4 py-3 text-sm outline-none focus:border-neutral-950 sm:text-base"
          />
        </div>

        <div className="md:col-span-2">
          <label className="text-sm font-semibold text-neutral-700">
            Tiêu đề lớn trang chủ
          </label>
          <textarea
            name="heroTitle"
            required
            rows={3}
            defaultValue={initialData.hero_title}
            className="mt-2 w-full rounded-2xl border border-neutral-200 px-4 py-3 text-xl font-bold leading-8 outline-none focus:border-neutral-950"
          />
        </div>

        <div className="md:col-span-2">
          <label className="text-sm font-semibold text-neutral-700">
            Mô tả trang chủ
          </label>
          <textarea
            name="heroDescription"
            required
            rows={4}
            defaultValue={initialData.hero_description}
            className="mt-2 w-full rounded-2xl border border-neutral-200 px-4 py-3 leading-7 outline-none focus:border-neutral-950"
          />
        </div>

        <div className="md:col-span-2">
          <label className="text-sm font-semibold text-neutral-700">
            Giới thiệu ngắn ở footer
          </label>
          <textarea
            name="shortDescription"
            required
            rows={3}
            defaultValue={initialData.short_description}
            className="mt-2 w-full rounded-2xl border border-neutral-200 px-4 py-3 leading-7 outline-none focus:border-neutral-950"
          />
        </div>

        <div>
          <label className="text-sm font-semibold text-neutral-700">
            Hotline
          </label>
          <input
            name="hotline"
            required
            defaultValue={initialData.hotline}
            className="mt-2 w-full rounded-2xl border border-neutral-200 px-4 py-3 text-sm outline-none focus:border-neutral-950 sm:text-base"
          />
        </div>

        <div>
          <label className="text-sm font-semibold text-neutral-700">
            Số Zalo
          </label>
          <input
            name="zaloPhone"
            required
            defaultValue={initialData.zalo_phone}
            className="mt-2 w-full rounded-2xl border border-neutral-200 px-4 py-3 text-sm outline-none focus:border-neutral-950 sm:text-base"
          />
        </div>

        <div>
          <label className="text-sm font-semibold text-neutral-700">
            Email
          </label>
          <input
            name="email"
            required
            type="email"
            defaultValue={initialData.email}
            className="mt-2 w-full rounded-2xl border border-neutral-200 px-4 py-3 text-sm outline-none focus:border-neutral-950 sm:text-base"
          />
        </div>

        <div>
          <label className="text-sm font-semibold text-neutral-700">
            Địa chỉ
          </label>
          <input
            name="address"
            required
            defaultValue={initialData.address}
            className="mt-2 w-full rounded-2xl border border-neutral-200 px-4 py-3 text-sm outline-none focus:border-neutral-950 sm:text-base"
          />
        </div>

        <div>
          <label className="text-sm font-semibold text-neutral-700">
            Facebook URL
          </label>
          <input
            name="facebookUrl"
            defaultValue={initialData.facebook_url || ""}
            placeholder="https://facebook.com/..."
            className="mt-2 w-full rounded-2xl border border-neutral-200 px-4 py-3 text-sm outline-none focus:border-neutral-950 sm:text-base"
          />
        </div>

        <div>
          <label className="text-sm font-semibold text-neutral-700">
            Messenger URL
          </label>
          <input
            name="messengerUrl"
            defaultValue={initialData.messenger_url || ""}
            placeholder="https://m.me/..."
            className="mt-2 w-full rounded-2xl border border-neutral-200 px-4 py-3 text-sm outline-none focus:border-neutral-950 sm:text-base"
          />
        </div>

        <div className="md:col-span-2">
          <label className="text-sm font-semibold text-neutral-700">
            Google Map URL
          </label>
          <input
            name="googleMapUrl"
            defaultValue={initialData.google_map_url || ""}
            placeholder="Link Google Map"
            className="mt-2 w-full rounded-2xl border border-neutral-200 px-4 py-3 text-sm outline-none focus:border-neutral-950 sm:text-base"
          />
        </div>
      </div>

      <button
        type="submit"
        disabled={loading}
        className="mt-6 rounded-full bg-neutral-950 px-7 py-3 text-sm font-semibold text-white disabled:opacity-60"
      >
        {loading ? "Đang lưu..." : "Cập nhật thông tin công ty"}
      </button>
    </form>
  );
}