import { PageHero } from "@/components/ui/PageHero";

const timeline = [
  {
    year: "2018",
    title: "Khởi đầu xưởng may đầu tiên",
    description:
      "Doanh nghiệp bắt đầu từ một xưởng sản xuất nhỏ, tập trung vào chất lượng và sự ổn định.",
  },
  {
    year: "2020",
    title: "Mở rộng dây chuyền sản xuất",
    description:
      "Tăng năng lực sản xuất, bổ sung đội ngũ kỹ thuật, kiểm hàng và quản lý đơn hàng.",
  },
  {
    year: "2023",
    title: "Ứng dụng quy trình số",
    description:
      "Chuẩn hóa quy trình tiếp nhận mẫu, sản xuất, kiểm soát chất lượng và theo dõi tiến độ.",
  },
  {
    year: "2026",
    title: "Hướng đến may mặc hiện đại",
    description:
      "Kết hợp thiết kế, công nghệ, sản xuất và phát triển bền vững trong từng sản phẩm.",
  },
];

export default function AboutPage() {
  return (
    <main>
      <PageHero
        eyebrow="Về chúng tôi"
        title="Doanh nghiệp may mặc hiện đại, lấy chất lượng làm nền tảng."
        description="FABRIX phát triển dựa trên năng lực sản xuất, đội ngũ kỹ thuật, quy trình kiểm soát chất lượng và tinh thần đổi mới trong ngành may mặc."
      />

      <section className="bg-white px-6 py-24">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-2">
          <div>
            <h2 className="text-4xl font-black tracking-tight text-neutral-950">
              Chúng tôi không chỉ may sản phẩm, mà còn xây dựng giải pháp đồng bộ cho thương hiệu.
            </h2>

            <p className="mt-6 leading-8 text-neutral-700">
              FABRIX cung cấp năng lực sản xuất cho nhiều nhóm sản phẩm như áo thun,
              áo polo, áo sơ mi, áo khoác, đồng phục và sản phẩm may theo yêu cầu.
              Mỗi đơn hàng được xử lý theo quy trình rõ ràng từ tư vấn chất liệu,
              phát triển mẫu, sản xuất đến kiểm tra chất lượng.
            </p>
          </div>

          <div className="rounded-[2rem] bg-neutral-950 p-8 text-white">
            <h3 className="text-2xl font-black">Giá trị cốt lõi</h3>

            <div className="mt-8 space-y-6">
              <div>
                <h4 className="font-bold">Chất lượng ổn định</h4>
                <p className="mt-2 text-neutral-400">
                  Kiểm soát thông số, chất liệu, đường may và độ hoàn thiện.
                </p>
              </div>

              <div>
                <h4 className="font-bold">Quy trình rõ ràng</h4>
                <p className="mt-2 text-neutral-400">
                  Theo dõi từng giai đoạn sản xuất để hạn chế sai sót và chậm tiến độ.
                </p>
              </div>

              <div>
                <h4 className="font-bold">Tư duy công nghệ</h4>
                <p className="mt-2 text-neutral-400">
                  Ứng dụng mô phỏng 3D, quản lý dữ liệu và số hóa quy trình vận hành.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-neutral-50 px-6 py-24">
        <div className="mx-auto max-w-7xl">
          <h2 className="text-4xl font-black tracking-tight text-neutral-950">
            Hành trình phát triển
          </h2>

          <div className="mt-12 grid gap-6 md:grid-cols-4">
            {timeline.map((item) => (
              <div
                key={item.year}
                className="rounded-[2rem] border border-neutral-200 bg-white p-6"
              >
                <div className="text-4xl font-black text-neutral-950">
                  {item.year}
                </div>
                <h3 className="mt-5 text-xl font-bold text-neutral-950">
                  {item.title}
                </h3>
                <p className="mt-4 leading-7 text-neutral-600">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}