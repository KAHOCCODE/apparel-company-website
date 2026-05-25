"use client";

import { createApplication } from "@/services/applicationService";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";

const MAX_FILE_SIZE = 5 * 1024 * 1024;

const applicationSchema = z.object({
  fullName: z.string().min(2, "Vui lòng nhập họ tên"),
  phone: z.string().min(8, "Vui lòng nhập số điện thoại"),
  email: z.string().email("Email chưa đúng định dạng"),
  position: z.string().min(2, "Vui lòng nhập vị trí ứng tuyển"),
  cv: z
    .any()
    .refine((files) => files?.length === 1, "Vui lòng tải CV")
    .refine(
      (files) => files?.[0]?.size <= MAX_FILE_SIZE,
      "CV không được vượt quá 5MB"
    )
    .refine((files) => {
      const file = files?.[0];
      if (!file) return false;

      const allowedTypes = [
        "application/pdf",
        "application/msword",
        "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
      ];

      return allowedTypes.includes(file.type);
    }, "CV chỉ hỗ trợ file PDF, DOC hoặc DOCX"),
  message: z.string().optional(),
});

type ApplicationFormValues = z.infer<typeof applicationSchema>;

type ApplicationFormProps = {
  defaultPosition?: string;
};

export function ApplicationForm({ defaultPosition = "" }: ApplicationFormProps) {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ApplicationFormValues>({
    resolver: zodResolver(applicationSchema),
    defaultValues: {
      position: defaultPosition,
    },
  });

  async function onSubmit(data: ApplicationFormValues) {
    try {
      await createApplication({
        fullName: data.fullName,
        phone: data.phone,
        email: data.email,
        position: data.position,
        message: data.message,
        cvFile: data.cv?.[0],
      });

      alert("Đã gửi hồ sơ ứng tuyển thành công.");
      reset();
    } catch (error) {
      console.error(error);
      alert("Gửi hồ sơ thất bại. Vui lòng thử lại.");
    }
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="mx-auto max-w-3xl rounded-[2rem] border border-neutral-200 bg-neutral-50 p-8"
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
          <label className="text-sm font-semibold text-neutral-700">
            Số điện thoại
          </label>
          <input
            {...register("phone")}
            className="mt-2 w-full rounded-2xl border border-neutral-200 bg-white px-4 py-3 outline-none focus:border-neutral-950"
          />
          {errors.phone && (
            <p className="mt-2 text-sm text-red-600">{errors.phone.message}</p>
          )}
        </div>

        <div>
          <label className="text-sm font-semibold text-neutral-700">Email</label>
          <input
            {...register("email")}
            className="mt-2 w-full rounded-2xl border border-neutral-200 bg-white px-4 py-3 outline-none focus:border-neutral-950"
          />
          {errors.email && (
            <p className="mt-2 text-sm text-red-600">{errors.email.message}</p>
          )}
        </div>

        <div>
          <label className="text-sm font-semibold text-neutral-700">
            Vị trí ứng tuyển
          </label>
          <input
            {...register("position")}
            className="mt-2 w-full rounded-2xl border border-neutral-200 bg-white px-4 py-3 outline-none focus:border-neutral-950"
          />
          {errors.position && (
            <p className="mt-2 text-sm text-red-600">{errors.position.message}</p>
          )}
        </div>

        <div className="md:col-span-2">
          <label className="text-sm font-semibold text-neutral-700">Tải CV</label>
          <input
            type="file"
            accept=".pdf,.doc,.docx"
            {...register("cv")}
            className="mt-2 w-full rounded-2xl border border-neutral-200 bg-white px-4 py-3 outline-none focus:border-neutral-950"
          />
          <p className="mt-2 text-xs text-neutral-500">
            Hỗ trợ PDF, DOC, DOCX. Dung lượng tối đa 5MB.
          </p>
          {errors.cv && (
            <p className="mt-2 text-sm text-red-600">
              {String(errors.cv.message)}
            </p>
          )}
        </div>

        <div className="md:col-span-2">
          <label className="text-sm font-semibold text-neutral-700">Lời nhắn</label>
          <textarea
            {...register("message")}
            rows={5}
            className="mt-2 w-full rounded-2xl border border-neutral-200 bg-white px-4 py-3 outline-none focus:border-neutral-950"
          />
        </div>
      </div>

      <button
        type="submit"
        disabled={isSubmitting}
        className="mt-6 rounded-full bg-neutral-950 px-7 py-3 text-sm font-semibold text-white disabled:cursor-not-allowed disabled:opacity-60"
      >
        {isSubmitting ? "Đang gửi..." : "Gửi hồ sơ"}
      </button>
    </form>
  );
}