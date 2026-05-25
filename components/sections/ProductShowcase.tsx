import { featuredProducts, productCategories } from "@/data/site-data";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";

export function ProductShowcase() {
  return (
    <section className="bg-white px-6 py-24">
      <div className="mx-auto max-w-7xl">
        <Reveal>
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="text-sm font-bold uppercase tracking-[0.3em] text-neutral-500">
                Sản phẩm
              </p>
              <h2 className="mt-4 max-w-2xl text-4xl font-black tracking-tight text-neutral-950 md:text-5xl">
                Trưng bày sản phẩm mẫu, không hiển thị giá bán.
              </h2>
            </div>

            <Button href="/san-pham" variant="secondary">
              Xem tất cả
            </Button>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="mt-10 flex flex-wrap gap-3">
            {productCategories.map((category) => (
              <span
                key={category}
                className="rounded-full border border-neutral-200 px-4 py-2 text-sm text-neutral-700"
              >
                {category}
              </span>
            ))}
          </div>
        </Reveal>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {featuredProducts.map((product, index) => (
            <Reveal key={product.name} delay={index * 0.12}>
              <article className="group rounded-[2rem] border border-neutral-200 bg-neutral-50 p-5 transition duration-300 hover:-translate-y-2 hover:shadow-xl">
                <div className="flex aspect-[4/3] items-center justify-center rounded-[1.5rem] bg-neutral-950 text-white">
                  <div className="text-center">
                    <div className="mx-auto mb-5 h-32 w-24 rounded-b-2xl rounded-t-[3rem] bg-white/10 transition duration-300 group-hover:scale-110" />
                    <p className="text-xs uppercase tracking-[0.3em] text-neutral-400">
                      3D Preview
                    </p>
                  </div>
                </div>

                <div className="mt-6">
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
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}