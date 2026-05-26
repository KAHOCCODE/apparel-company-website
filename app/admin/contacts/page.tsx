import { redirect } from "next/navigation";
import { isAdminAuthenticated } from "@/lib/admin-auth";
import { supabaseAdmin } from "@/lib/supabase-admin";
import { StatusSelect } from "@/components/admin/StatusSelect";
import { AdminShell } from "@/components/admin/AdminShell";

export const dynamic = "force-dynamic";

const contactStatusOptions = [
  { label: "Mới", value: "new" },
  { label: "Đã xem", value: "viewed" },
  { label: "Đã liên hệ", value: "contacted" },
  { label: "Đã xử lý", value: "resolved" },
  { label: "Bỏ qua", value: "ignored" },
];

export default async function AdminContactsPage() {
  const isAdmin = await isAdminAuthenticated();

  if (!isAdmin) {
    redirect("/admin/login");
  }

  const { data: contacts } = await supabaseAdmin
    .from("contact_messages")
    .select("*")
    .order("created_at", { ascending: false });

  return (
    <AdminShell
      eyebrow="Liên hệ"
      title="Liên hệ khách hàng"
      description="Xem thông tin khách hàng, đối tác gửi form liên hệ và cập nhật trạng thái xử lý."
    >
      <div className="space-y-4">
        {contacts?.map((item) => (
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
                  endpoint={`/api/admin/contacts/${item.id}`}
                  options={contactStatusOptions}
                />
              </div>
            </div>

            <div className="mt-5 rounded-[1.5rem] bg-neutral-50 p-4">
              <p className="whitespace-pre-line text-sm leading-7 text-neutral-700 sm:text-base">
                {item.message}
              </p>
            </div>

            <p className="mt-5 text-sm text-neutral-500">
              Gửi lúc: {new Date(item.created_at).toLocaleString("vi-VN")}
            </p>
          </article>
        ))}

        {contacts?.length === 0 && (
          <div className="rounded-[2rem] bg-white p-8 text-neutral-600">
            Chưa có liên hệ nào.
          </div>
        )}
      </div>
    </AdminShell>
  );
}