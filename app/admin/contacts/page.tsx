import { AdminNav } from "@/components/admin/AdminNav";
import { redirect } from "next/navigation";
import { isAdminAuthenticated } from "@/lib/admin-auth";
import { supabaseAdmin } from "@/lib/supabase-admin";
import { StatusSelect } from "@/components/admin/StatusSelect";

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
    <main className="min-h-screen bg-[#f5f1ea] px-6 pb-20 pt-36">
      <div className="mx-auto max-w-7xl">
        <AdminNav />
        <h1 className="text-5xl font-black text-neutral-950">
          Liên hệ khách hàng
        </h1>

        <div className="mt-10 space-y-5">
          {contacts?.map((item) => (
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
                  endpoint={`/api/admin/contacts/${item.id}`}
                  options={contactStatusOptions}
                />
              </div>

              <p className="mt-5 leading-7 text-neutral-700">{item.message}</p>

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
      </div>
    </main>
  );
}