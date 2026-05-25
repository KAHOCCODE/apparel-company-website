import { AdminNav } from "@/components/admin/AdminNav";
import { redirect } from "next/navigation";
import { isAdminAuthenticated } from "@/lib/admin-auth";
import { supabaseAdmin } from "@/lib/supabase-admin";
import { StatusSelect } from "@/components/admin/StatusSelect";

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
    <main className="min-h-screen bg-[#f5f1ea] px-6 pb-20 pt-36">
      <div className="mx-auto max-w-7xl">
        <AdminNav />
        <h1 className="text-5xl font-black text-neutral-950">
          Hồ sơ ứng tuyển
        </h1>

        <div className="mt-10 space-y-5">
          {applications?.map((item) => (
            <article
              key={item.id}
              className="rounded-[2rem] bg-white p-6 shadow-sm"
            >
              <div className="flex flex-col justify-between gap-4 md:flex-row">
                <div>
                  <h2 className="text-2xl font-black text-neutral-950">
                    {item.full_name}
                  </h2>

                  <p className="mt-2 text-sm text-neutral-600">
                    {item.phone} · {item.email}
                  </p>
                </div>

                <StatusSelect
                  currentStatus={item.status}
                  endpoint={`/api/admin/applications/${item.id}`}
                  options={applicationStatusOptions}
                />
              </div>

              <div className="mt-5 grid gap-4 md:grid-cols-2">
                <p>
                  <span className="font-semibold">Vị trí:</span>{" "}
                  {item.position}
                </p>

                <div>
                  <span className="font-semibold">CV:</span>{" "}
                  {item.cv_file_name || "Không có"}
                </div>
              </div>

              {item.message && (
                <p className="mt-5 leading-7 text-neutral-700">
                  {item.message}
                </p>
              )}

              <div className="mt-6 flex flex-wrap items-center gap-3">
                {item.cv_file_name && (
                  <a
                    href={`/api/admin/applications/${item.id}/cv`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex rounded-full bg-neutral-950 px-5 py-3 text-sm font-semibold text-white"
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
      </div>
    </main>
  );
}