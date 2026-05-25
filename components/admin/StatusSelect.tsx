"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

type StatusOption = {
  label: string;
  value: string;
};

type StatusSelectProps = {
  currentStatus: string;
  endpoint: string;
  options: StatusOption[];
};

export function StatusSelect({
  currentStatus,
  endpoint,
  options,
}: StatusSelectProps) {
  const router = useRouter();
  const [status, setStatus] = useState(currentStatus);
  const [loading, setLoading] = useState(false);

  async function handleChange(nextStatus: string) {
    setStatus(nextStatus);
    setLoading(true);

    try {
      const response = await fetch(endpoint, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          status: nextStatus,
        }),
      });

      if (!response.ok) {
        alert("Cập nhật trạng thái thất bại");
        setStatus(currentStatus);
        return;
      }

      router.refresh();
    } catch (error) {
      console.error(error);
      alert("Cập nhật trạng thái thất bại");
      setStatus(currentStatus);
    } finally {
      setLoading(false);
    }
  }

  return (
    <select
      value={status}
      disabled={loading}
      onChange={(event) => handleChange(event.target.value)}
      className="h-fit rounded-full border border-neutral-200 bg-neutral-100 px-4 py-2 text-sm font-semibold text-neutral-700 outline-none disabled:opacity-60"
    >
      {options.map((option) => (
        <option key={option.value} value={option.value}>
          {option.label}
        </option>
      ))}
    </select>
  );
}