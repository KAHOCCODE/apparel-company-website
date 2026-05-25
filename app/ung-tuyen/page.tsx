import { PageHero } from "@/components/ui/PageHero";

export default function ApplyPage() {
  return (
    <main>
      <PageHero
        eyebrow="Ứng tuyển"
        title="Gửi hồ sơ ứng tuyển trực tiếp qua website."
        description="Form này hiện là giao diện mẫu. Sau khi kết nối Supabase, dữ liệu ứng viên và CV sẽ được lưu vào hệ thống quản trị."
      />

      <section className="bg-white px-6 py-24">
        <form className="mx-auto max-w-3xl rounded-[2rem] border border-neutral-200 bg-neutral-50 p-8">
          <div className="grid gap-5 md:grid-cols-2">
            <div>
              <label className="text-sm font-semibold text-neutral-700">
                Họ tên
              </label>
              <input className="mt-2 w-full rounded-2xl border border-neutral-200 bg-white px-4 py-3 outline-none" />
            </div>

            <div>
              <label className="text-sm font-semibold text-neutral-700">
                Số điện thoại
              </label>
              <input className="mt-2 w-full rounded-2xl border border-neutral-200 bg-white px-4 py-3 outline-none" />
            </div>

            <div>
              <label className="text-sm font-semibold text-neutral-700">
                Email
              </label>
              <input className="mt-2 w-full rounded-2xl border border-neutral-200 bg-white px-4 py-3 outline-none" />
            </div>

            <div>
              <label className="text-sm font-semibold text-neutral-700">
                Vị trí ứng tuyển
              </label>
              <input className="mt-2 w-full rounded-2xl border border-neutral-200 bg-white px-4 py-3 outline-none" />
            </div>

            <div className="md:col-span-2">
              <label className="text-sm font-semibold text-neutral-700">
                Tải CV
              </label>
              <input
                type="file"
                className="mt-2 w-full rounded-2xl border border-neutral-200 bg-white px-4 py-3 outline-none"
              />
            </div>

            <div className="md:col-span-2">
              <label className="text-sm font-semibold text-neutral-700">
                Lời nhắn
              </label>
              <textarea
                rows={5}
                className="mt-2 w-full rounded-2xl border border-neutral-200 bg-white px-4 py-3 outline-none"
              />
            </div>
          </div>

          <button className="mt-6 rounded-full bg-neutral-950 px-7 py-3 text-sm font-semibold text-white">
            Gửi hồ sơ
          </button>
        </form>
      </section>
    </main>
  );
}