import { PageHero } from "@/components/ui/PageHero";
import { technologies } from "@/data/site-data";

export default function TechnologyPage() {
  return (
    <main>
      <PageHero
        eyebrow="Công nghệ"
        title="Số hóa quy trình may mặc để tăng tốc độ và độ chính xác."
        description="Website thể hiện định hướng ứng dụng công nghệ vào thiết kế, mô phỏng sản phẩm, quản lý tiến độ và kiểm soát chất lượng."
      />

      <section className="bg-white px-6 py-24">
        <div className="mx-auto grid max-w-7xl gap-6 md:grid-cols-3">
          {technologies.map((item) => (
            <article
              key={item.title}
              className="rounded-[2rem] border border-neutral-200 bg-neutral-50 p-8"
            >
              <h2 className="text-2xl font-black text-neutral-950">
                {item.title}
              </h2>
              <p className="mt-5 leading-8 text-neutral-700">
                {item.description}
              </p>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}