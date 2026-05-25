import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import type { Product } from "@/types/product";

type ProductShowcaseProps = {
  products: Product[];
};

export function ProductShowcase({ products }: ProductShowcaseProps) {
  const categories = Array.from(new Set(products.map((item) => item.category)));

  return (
    <section className="relative overflow-hidden bg-white px-6 py-24">
      <div className="absolute right-0 top-0 h-80 w-80 rounded-full bg-neutral-100 blur-3xl" />
      <div className="absolute bottom-0 left-0 h-96 w-96 rounded-full bg-[#f5f1ea] blur-3xl" />

      <div className="relative mx-auto max-w-7xl">
        <Reveal>
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="text-sm font-bold uppercase tracking-[0.3em] text-neutral-500">
                Sản phẩm
              </p>

              <h2 className="mt-4 max-w-2xl text-4xl font-black tracking-tight text-neutral-950 md:text-5xl">
                Trưng bày sản phẩm mẫu, không hiển thị giá bán.
              </h2>

              <p className="mt-5 max-w-2xl leading-8 text-neutral-600">
                Mỗi sản phẩm được trình bày như một mẫu năng lực: chất liệu,
                ứng dụng, kiểu dáng và khả năng tùy chỉnh theo nhận diện thương hiệu.
              </p>
            </div>

            <Button href="/san-pham" variant="secondary">
              Xem tất cả
            </Button>
          </div>
        </Reveal>

        {categories.length > 0 && (
          <Reveal delay={0.1}>
            <div className="mt-10 flex flex-wrap gap-3">
              {categories.map((category) => (
                <span
                  key={category}
                  className="rounded-full border border-neutral-200 bg-white px-4 py-2 text-sm font-medium text-neutral-700 shadow-sm"
                >
                  {category}
                </span>
              ))}
            </div>
          </Reveal>
        )}

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {products.map((product, index) => (
            <Reveal key={product.id} delay={index * 0.12}>
              <article className="group overflow-hidden rounded-[2rem] border border-neutral-200 bg-white shadow-sm transition duration-300 hover:-translate-y-2 hover:shadow-2xl">
                <div className="flex aspect-[4/3] items-center justify-center overflow-hidden bg-neutral-950 text-white">
                  {product.image_url ? (
                    <img
                      src={product.image_url}
                      alt={product.name}
                      className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                    />
                  ) : (
                    <div className="text-center">
                      <div className="mx-auto mb-5 h-32 w-24 rounded-b-2xl rounded-t-[3rem] bg-white/10 transition duration-300 group-hover:scale-110" />
                      <p className="text-xs uppercase tracking-[0.3em] text-neutral-400">
                        Product Image
                      </p>
                    </div>
                  )}
                </div>

                <div className="p-6">
                  <p className="text-sm font-medium text-neutral-500">
                    {product.category}
                  </p>

                  <h3 className="mt-2 text-2xl font-black text-neutral-950">
                    {product.name}
                  </h3>

                  <p className="mt-3 text-sm text-neutral-600">
                    {product.material}
                  </p>

                  <p className="mt-4 leading-7 text-neutral-700">
                    {product.description}
                  </p>

                  <div className="mt-6 flex flex-wrap gap-2">
                    {product.colors?.slice(0, 3).map((color) => (
                      <span
                        key={color}
                        className="rounded-full bg-neutral-100 px-3 py-1 text-xs font-medium text-neutral-600"
                      >
                        {color}
                      </span>
                    ))}
                  </div>

                  <Link
                    href={`/san-pham/${product.slug}`}
                    className="mt-6 inline-flex rounded-full bg-neutral-950 px-5 py-3 text-sm font-semibold text-white transition hover:bg-neutral-800"
                  >
                    Xem chi tiết
                  </Link>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        {products.length === 0 && (
          <div className="mt-12 rounded-[2rem] border border-neutral-200 bg-neutral-50 p-8 text-neutral-600">
            Chưa có sản phẩm nổi bật.
          </div>
        )}
      </div>
    </section>
  );
}