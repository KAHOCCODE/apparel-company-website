import { redirect } from "next/navigation";
import { isAdminAuthenticated } from "@/lib/admin-auth";
import { supabaseAdmin } from "@/lib/supabase-admin";
import { StatusSelect } from "@/components/admin/StatusSelect";
import { AdminShell } from "@/components/admin/AdminShell";

export const dynamic = "force-dynamic";

const applicationStatusOptions = [
  { label: "Mới", value: "new" },
  { label: "Đã xem", value: "viewed" },
  { label: "Hẹn phỏng vấn", value: "interview" },
  { label: "Đã nhận", value: "accepted" },
  { label: "Từ chối", value: "rejected" },
];

export default async function AdminApplicationsPage() {
  const isAdmin = await isAdminAuthenticated();

  if (!isAdmin) {
    redirect("/admin/login");
  }

  const { data: applications } = await supabaseAdmin
    .from("job_applications")
    .select("*")
    .order("created_at", { ascending: false });

  return (
    <AdminShell
      eyebrow="Ứng viên"
      title="Hồ sơ ứng tuyển"
      description="Xem thông tin ứng viên, vị trí ứng tuyển, CV và cập nhật trạng thái tuyển dụng."
    >
      <div className="space-y-4">
        {applications?.map((item) => (
          <article
            key={item.id}
            className="rounded-[1.5rem] border border-neutral-200 bg-white p-5 shadow-sm sm:rounded-[2rem] sm:p-6"
          >
            <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-start">
              <div className="min-w-0">
                <h2 className="text-2xl font-black text-neutral-950">
                  {item.full_name}
                </h2>

                <div className="mt-2 flex flex-col gap-1 text-sm text-neutral-600 sm:flex-row sm:flex-wrap sm:gap-2">
                  <span>{item.phone}</span>
                  <span className="hidden sm:inline">·</span>
                  <span className="break-all">{item.email}</span>
                </div>
              </div>

              <div className="w-full shrink-0 lg:w-auto">
                <StatusSelect
                  currentStatus={item.status}
                  endpoint={`/api/admin/applications/${item.id}`}
                  options={applicationStatusOptions}
                />
              </div>
            </div>

            <div className="mt-5 grid gap-4 md:grid-cols-2">
              <div className="rounded-[1.5rem] bg-neutral-50 p-4">
                <p className="text-sm font-semibold text-neutral-500">
                  Vị trí ứng tuyển
                </p>

                <p className="mt-2 font-bold text-neutral-950">
                  {item.position}
                </p>
              </div>

              <div className="rounded-[1.5rem] bg-neutral-50 p-4">
                <p className="text-sm font-semibold text-neutral-500">CV</p>

                <p className="mt-2 break-all font-bold text-neutral-950">
                  {item.cv_file_name || "Không có"}
                </p>
              </div>
            </div>

            {item.message && (
              <div className="mt-5 rounded-[1.5rem] bg-neutral-50 p-4">
                <p className="whitespace-pre-line text-sm leading-7 text-neutral-700 sm:text-base">
                  {item.message}
                </p>
              </div>
            )}

            <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
              {item.cv_file_name && (
                <a
                  href={`/api/admin/applications/${item.id}/cv`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex justify-center rounded-full bg-neutral-950 px-5 py-3 text-sm font-bold text-white"
                >
                  Xem CV
                </a>
              )}

              <p className="text-sm text-neutral-500">
                Gửi lúc: {new Date(item.created_at).toLocaleString("vi-VN")}
              </p>
            </div>
          </article>
        ))}

        {applications?.length === 0 && (
          <div className="rounded-[2rem] bg-white p-8 text-neutral-600">
            Chưa có hồ sơ ứng tuyển nào.
          </div>
        )}
      </div>
    </AdminShell>
  );
}