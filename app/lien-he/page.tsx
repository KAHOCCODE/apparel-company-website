import { PageHero } from "@/components/ui/PageHero";

export default function ContactPage() {
  return (
    <main>
      <PageHero
        eyebrow="Liên hệ"
        title="Kết nối với FABRIX để trao đổi hợp tác, sản xuất và tuyển dụng."
        description="Khách hàng, đối tác và ứng viên có thể liên hệ qua form, hotline, Zalo hoặc email."
      />

      <section className="bg-white px-6 py-24">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.8fr_1.2fr]">
          <div className="rounded-[2rem] bg-neutral-950 p-8 text-white">
            <h2 className="text-3xl font-black">Thông tin liên hệ</h2>

            <div className="mt-8 space-y-5 text-neutral-300">
              <p>Hotline: 0900 000 000</p>
              <p>Zalo: 0900 000 000</p>
              <p>Email: contact@fabrix.vn</p>
              <p>Địa chỉ: Khu công nghiệp, Việt Nam</p>
            </div>

            <div className="mt-8 rounded-[1.5rem] bg-white/10 p-6 text-sm leading-7 text-neutral-300">
              Khu vực này sau có thể nhúng Google Map, Messenger, Zalo và chatbot hỗ trợ tự động.
            </div>
          </div>

          <form className="rounded-[2rem] border border-neutral-200 bg-neutral-50 p-8">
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

              <div className="md:col-span-2">
                <label className="text-sm font-semibold text-neutral-700">
                  Email
                </label>
                <input className="mt-2 w-full rounded-2xl border border-neutral-200 bg-white px-4 py-3 outline-none" />
              </div>

              <div className="md:col-span-2">
                <label className="text-sm font-semibold text-neutral-700">
                  Nội dung cần trao đổi
                </label>
                <textarea
                  rows={6}
                  className="mt-2 w-full rounded-2xl border border-neutral-200 bg-white px-4 py-3 outline-none"
                />
              </div>
            </div>

            <button className="mt-6 rounded-full bg-neutral-950 px-7 py-3 text-sm font-semibold text-white">
              Gửi liên hệ
            </button>
          </form>
        </div>
      </section>
    </main>
  );
}