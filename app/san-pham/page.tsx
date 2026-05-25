import { PageHero } from "@/components/ui/PageHero";
import { featuredProducts, productCategories } from "@/data/site-data";

export default function ProductsPage() {
  return (
    <main>
      <PageHero
        eyebrow="Sản phẩm"
        title="Catalogue sản phẩm mẫu dành cho đối tác và khách hàng doanh nghiệp."
        description="Trang sản phẩm chỉ dùng để giới thiệu năng lực thiết kế, chất liệu, kiểu dáng và khả năng sản xuất. Website không hiển thị giá và không có chức năng bán hàng."
      />

      <section className="bg-white px-6 py-24">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-wrap gap-3">
            {productCategories.map((category) => (
              <span
                key={category}
                className="rounded-full border border-neutral-200 px-5 py-2 text-sm font-medium text-neutral-700"
              >
                {category}
              </span>
            ))}
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {featuredProducts.map((product) => (
              <article
                key={product.name}
                className="rounded-[2rem] border border-neutral-200 bg-neutral-50 p-5"
              >
                <div className="flex aspect-[4/3] items-center justify-center rounded-[1.5rem] bg-neutral-950 text-white">
                  <div className="text-center">
                    <div className="mx-auto mb-5 h-36 w-28 rounded-t-[4rem] rounded-b-2xl bg-white/10" />
                    <p className="text-xs uppercase tracking-[0.3em] text-neutral-400">
                      3D Preview
                    </p>
                  </div>
                </div>

                <div className="mt-6">
                  <p className="text-sm text-neutral-500">{product.category}</p>
                  <h2 className="mt-2 text-2xl font-black text-neutral-950">
                    {product.name}
                  </h2>
                  <p className="mt-3 text-sm text-neutral-600">
                    {product.material}
                  </p>
                  <p className="mt-4 leading-7 text-neutral-700">
                    {product.description}
                  </p>

                  <button className="mt-6 rounded-full bg-neutral-950 px-5 py-3 text-sm font-semibold text-white">
                    Yêu cầu tư vấn
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}