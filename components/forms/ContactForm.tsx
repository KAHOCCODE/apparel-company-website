"use client";

import { createContactMessage } from "@/services/contactService";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";

const contactSchema = z.object({
  fullName: z.string().min(2, "Vui lòng nhập họ tên"),
  phone: z.string().min(8, "Vui lòng nhập số điện thoại"),
  email: z.string().email("Email chưa đúng định dạng"),
  message: z.string().min(10, "Nội dung cần ít nhất 10 ký tự"),
});

type ContactFormValues = z.infer<typeof contactSchema>;

export function ContactForm() {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
  });

  async function onSubmit(data: ContactFormValues) {
    try {
      await createContactMessage(data);
      alert("Đã gửi thông tin liên hệ thành công.");
      reset();
    } catch (error) {
      console.error(error);
      alert("Gửi liên hệ thất bại. Vui lòng thử lại.");
    }
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="rounded-[2rem] border border-neutral-200 bg-neutral-50 p-8"
    >
      <div className="grid gap-5 md:grid-cols-2">
        <div>
          <label className="text-sm font-semibold text-neutral-700">Họ tên</label>
          <input
            {...register("fullName")}
            className="mt-2 w-full rounded-2xl border border-neutral-200 bg-white px-4 py-3 outline-none focus:border-neutral-950"
          />
          {errors.fullName && (
            <p className="mt-2 text-sm text-red-600">{errors.fullName.message}</p>
          )}
        </div>

        <div>
          <label className="text-sm font-semibold text-neutral-700">Số điện thoại</label>
          <input
            {...register("phone")}
            className="mt-2 w-full rounded-2xl border border-neutral-200 bg-white px-4 py-3 outline-none focus:border-neutral-950"
          />
          {errors.phone && (
            <p className="mt-2 text-sm text-red-600">{errors.phone.message}</p>
          )}
        </div>

        <div className="md:col-span-2">
          <label className="text-sm font-semibold text-neutral-700">Email</label>
          <input
            {...register("email")}
            className="mt-2 w-full rounded-2xl border border-neutral-200 bg-white px-4 py-3 outline-none focus:border-neutral-950"
          />
          {errors.email && (
            <p className="mt-2 text-sm text-red-600">{errors.email.message}</p>
          )}
        </div>

        <div className="md:col-span-2">
          <label className="text-sm font-semibold text-neutral-700">
            Nội dung cần trao đổi
          </label>
          <textarea
            {...register("message")}
            rows={6}
            className="mt-2 w-full rounded-2xl border border-neutral-200 bg-white px-4 py-3 outline-none focus:border-neutral-950"
          />
          {errors.message && (
            <p className="mt-2 text-sm text-red-600">{errors.message.message}</p>
          )}
        </div>
      </div>

      <button
        type="submit"
        disabled={isSubmitting}
        className="mt-6 rounded-full bg-neutral-950 px-7 py-3 text-sm font-semibold text-white disabled:cursor-not-allowed disabled:opacity-60"
      >
        {isSubmitting ? "Đang gửi..." : "Gửi liên hệ"}
      </button>
    </form>
  );
}