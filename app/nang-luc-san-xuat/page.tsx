import { PageHero } from "@/components/ui/PageHero";

const processSteps = [
  "Tiếp nhận yêu cầu",
  "Tư vấn chất liệu",
  "Thiết kế mẫu",
  "Dựng rập",
  "May mẫu",
  "Duyệt mẫu",
  "Sản xuất hàng loạt",
  "Kiểm tra chất lượng",
  "Đóng gói",
  "Bàn giao",
];

export default function FactoryCapabilityPage() {
  return (
    <main>
      <PageHero
        eyebrow="Năng lực sản xuất"
        title="Quy trình sản xuất rõ ràng từ ý tưởng đến thành phẩm."
        description="FABRIX tập trung vào khả năng sản xuất ổn định, kiểm soát chất lượng và đáp ứng nhiều nhóm sản phẩm may mặc khác nhau."
      />

      <section className="bg-white px-6 py-24">
        <div className="mx-auto max-w-7xl">
          <h2 className="text-4xl font-black tracking-tight text-neutral-950">
            Quy trình sản xuất
          </h2>

          <div className="mt-12 grid gap-5 md:grid-cols-5">
            {processSteps.map((step, index) => (
              <div
                key={step}
                className="rounded-[1.5rem] border border-neutral-200 bg-neutral-50 p-5"
              >
                <div className="text-3xl font-black text-neutral-950">
                  {String(index + 1).padStart(2, "0")}
                </div>
                <p className="mt-4 font-semibold text-neutral-800">{step}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-neutral-950 px-6 py-24 text-white">
        <div className="mx-auto grid max-w-7xl gap-6 md:grid-cols-4">
          <div className="rounded-[2rem] bg-white/5 p-7">
            <div className="text-4xl font-black">12+</div>
            <p className="mt-3 text-neutral-400">Dây chuyền sản xuất</p>
          </div>

          <div className="rounded-[2rem] bg-white/5 p-7">
            <div className="text-4xl font-black">500K+</div>
            <p className="mt-3 text-neutral-400">Sản phẩm mỗi tháng</p>
          </div>

          <div className="rounded-[2rem] bg-white/5 p-7">
            <div className="text-4xl font-black">80+</div>
            <p className="mt-3 text-neutral-400">Đối tác doanh nghiệp</p>
          </div>

          <div className="rounded-[2rem] bg-white/5 p-7">
            <div className="text-4xl font-black">QC</div>
            <p className="mt-3 text-neutral-400">Kiểm soát chất lượng nhiều bước</p>
          </div>
        </div>
      </section>
    </main>
  );
}