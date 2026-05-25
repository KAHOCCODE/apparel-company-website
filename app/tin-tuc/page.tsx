import { PageHero } from "@/components/ui/PageHero";

const posts = [
  {
    title: "Xu hướng số hóa trong ngành may mặc hiện đại",
    category: "Công nghệ",
    date: "25/05/2026",
    excerpt:
      "Doanh nghiệp may mặc ngày càng chú trọng dữ liệu, mô phỏng 3D và quy trình vận hành số.",
  },
  {
    title: "FABRIX mở rộng nhóm sản phẩm đồng phục doanh nghiệp",
    category: "Sản phẩm",
    date: "20/05/2026",
    excerpt:
      "Các mẫu áo polo, áo sơ mi và áo khoác được phát triển theo hướng linh hoạt, dễ tùy chỉnh.",
  },
  {
    title: "Thông báo tuyển dụng nhân sự xưởng sản xuất",
    category: "Tuyển dụng",
    date: "18/05/2026",
    excerpt:
      "Doanh nghiệp tuyển dụng thêm nhiều vị trí sản xuất, QC, kỹ thuật và vận hành.",
  },
];

export default function NewsPage() {
  return (
    <main>
      <PageHero
        eyebrow="Tin tức"
        title="Cập nhật hoạt động công ty, sản phẩm, công nghệ và tuyển dụng."
        description="Khu vực tin tức giúp doanh nghiệp chia sẻ thông tin mới, tăng độ tin cậy và hỗ trợ SEO cho website."
      />

      <section className="bg-white px-6 py-24">
        <div className="mx-auto grid max-w-7xl gap-6 md:grid-cols-3">
          {posts.map((post) => (
            <article
              key={post.title}
              className="rounded-[2rem] border border-neutral-200 bg-neutral-50 p-7"
            >
              <div className="text-sm font-medium text-neutral-500">
                {post.category} · {post.date}
              </div>

              <h2 className="mt-5 text-2xl font-black text-neutral-950">
                {post.title}
              </h2>

              <p className="mt-4 leading-7 text-neutral-700">
                {post.excerpt}
              </p>

              <button className="mt-6 rounded-full border border-neutral-300 px-5 py-3 text-sm font-semibold">
                Đọc thêm
              </button>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}