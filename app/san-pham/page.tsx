import Link from "next/link";
import { PageHero } from "@/components/ui/PageHero";
import { getPublicProducts } from "@/services/productService";

export const dynamic = "force-dynamic";

export default async function ProductsPage() {
  const products = await getPublicProducts();
  const categories = Array.from(new Set(products.map((item) => item.category)));

  return (
    <main>
      <PageHero
        eyebrow="Sản phẩm"
        title="Catalogue sản phẩm mẫu dành cho đối tác và khách hàng doanh nghiệp."
        description="Trang sản phẩm chỉ dùng để giới thiệu năng lực thiết kế, chất liệu, kiểu dáng và khả năng sản xuất. Website không hiển thị giá và không có chức năng bán hàng."
      />

      <section className="bg-white px-6 py-24">
        <div className="mx-auto max-w-7xl">
          {categories.length > 0 && (
            <div className="flex flex-wrap gap-3">
              {categories.map((category) => (
                <span
                  key={category}
                  className="rounded-full border border-neutral-200 px-5 py-2 text-sm font-medium text-neutral-700"
                >
                  {category}
                </span>
              ))}
            </div>
          )}

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {products.map((product) => (
              <article
                key={product.id}
                className="rounded-[2rem] border border-neutral-200 bg-neutral-50 p-5 transition duration-300 hover:-translate-y-2 hover:shadow-xl"
              >
                <div className="flex aspect-[4/3] items-center justify-center overflow-hidden rounded-[1.5rem] bg-neutral-950 text-white">
                  {product.image_url ? (
                    <img
                      src={product.image_url}
                      alt={product.name}
                      className="h-full w-full object-cover transition duration-500 hover:scale-105"
                    />
                  ) : (
                    <div className="text-center">
                      <div className="mx-auto mb-5 h-36 w-28 rounded-b-2xl rounded-t-[4rem] bg-white/10" />
                      <p className="text-xs uppercase tracking-[0.3em] text-neutral-400">
                        3D Preview
                      </p>
                    </div>
                  )}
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

                  <Link
                    href={`/san-pham/${product.slug}`}
                    className="mt-6 inline-flex rounded-full bg-neutral-950 px-5 py-3 text-sm font-semibold text-white"
                  >
                    Xem chi tiết
                  </Link>
                </div>
              </article>
            ))}
          </div>

          {products.length === 0 && (
            <div className="rounded-[2rem] border border-neutral-200 bg-neutral-50 p-8 text-neutral-600">
              Chưa có sản phẩm nào.
            </div>
          )}
        </div>
      </section>
    </main>
  );
}