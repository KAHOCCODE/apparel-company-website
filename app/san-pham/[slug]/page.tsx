import Link from "next/link";
import { notFound } from "next/navigation";
import { ProductDetailModel } from "@/components/three/ProductDetailModel";
import { getPublicProductBySlug, getPublicProducts } from "@/services/productService";

type ProductDetailPageProps = {
  params: Promise<{
    slug: string;
  }>;
};

export const dynamic = "force-dynamic";

export async function generateStaticParams() {
  const products = await getPublicProducts();

  return products.map((product) => ({
    slug: product.slug,
  }));
}

export default async function ProductDetailPage({
  params,
}: ProductDetailPageProps) {
  const { slug } = await params;
  const product = await getPublicProductBySlug(slug);

  if (!product) {
    notFound();
  }

  return (
    <main>
      <section className="bg-[#f5f1ea] px-6 pb-20 pt-36">
        <div className="mx-auto max-w-7xl">
          <Link
            href="/san-pham"
            className="text-sm font-semibold text-neutral-600 hover:text-neutral-950"
          >
            ← Quay lại sản phẩm
          </Link>

          <div className="mt-10 grid gap-12 lg:grid-cols-2 lg:items-center">
            <div>
              <p className="text-sm font-bold uppercase tracking-[0.3em] text-neutral-500">
                {product.category}
              </p>

              <h1 className="mt-5 text-5xl font-black leading-tight tracking-tight text-neutral-950 md:text-7xl">
                {product.name}
              </h1>

              <p className="mt-6 text-lg leading-8 text-neutral-700">
                {product.description}
              </p>

              <div className="mt-8 rounded-[2rem] bg-white p-6 shadow-sm">
                <h2 className="text-xl font-black text-neutral-950">
                  Thông tin sản phẩm
                </h2>

                <div className="mt-5 space-y-4 text-neutral-700">
                  <p>
                    <span className="font-semibold text-neutral-950">
                      Chất liệu:
                    </span>{" "}
                    {product.material}
                  </p>

                  <div>
                    <span className="font-semibold text-neutral-950">
                      Màu sắc mẫu:
                    </span>

                    <div className="mt-3 flex flex-wrap gap-2">
                      {product.colors.map((color) => (
                        <span
                          key={color}
                          className="rounded-full border border-neutral-200 px-4 py-2 text-sm"
                        >
                          {color}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div>
                    <span className="font-semibold text-neutral-950">
                      Ứng dụng:
                    </span>

                    <div className="mt-3 flex flex-wrap gap-2">
                      {product.applications.map((item) => (
                        <span
                          key={item}
                          className="rounded-full bg-neutral-100 px-4 py-2 text-sm"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-8 flex flex-wrap gap-4">
                <Link
                  href="/lien-he"
                  className="rounded-full bg-neutral-950 px-6 py-3 text-sm font-semibold text-white"
                >
                  Yêu cầu tư vấn
                </Link>

                <Link
                  href="/lien-he"
                  className="rounded-full border border-neutral-300 bg-white px-6 py-3 text-sm font-semibold text-neutral-950"
                >
                  Liên hệ đặt mẫu
                </Link>
              </div>

              <p className="mt-5 text-sm text-neutral-500">
                Website chỉ giới thiệu sản phẩm mẫu, không hiển thị giá và không có chức năng bán hàng.
              </p>
            </div>

            {product.image_url ? (
              <div className="overflow-hidden rounded-[2rem] bg-neutral-950 p-4 shadow-2xl">
                <img
                  src={product.image_url}
                  alt={product.name}
                  className="h-full min-h-[520px] w-full rounded-[1.5rem] object-cover"
                />
              </div>
            ) : (
              <ProductDetailModel />
            )}
          </div>
        </div>
      </section>
    </main>
  );
}