"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

type DeleteCareerButtonProps = {
  id: string;
};

export function DeleteCareerButton({ id }: DeleteCareerButtonProps) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  async function handleDelete() {
    const confirmed = confirm("Bạn có chắc muốn xóa tin tuyển dụng này không?");

    if (!confirmed) {
      return;
    }

    setLoading(true);

    try {
      const response = await fetch(`/api/admin/careers/${id}`, {
        method: "DELETE",
      });

      if (!response.ok) {
        alert("Xóa tin tuyển dụng thất bại");
        return;
      }

      router.refresh();
    } catch (error) {
      console.error(error);
      alert("Xóa tin tuyển dụng thất bại");
    } finally {
      setLoading(false);
    }
  }

  return (
    <button
      type="button"
      onClick={handleDelete}
      disabled={loading}
      className="rounded-full bg-red-600 px-4 py-2 text-sm font-semibold text-white disabled:opacity-60"
    >
      {loading ? "Đang xóa..." : "Xóa"}
    </button>
  );
}