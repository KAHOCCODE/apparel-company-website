import { AdminNav } from "@/components/admin/AdminNav";
import Link from "next/link";
import { redirect } from "next/navigation";
import { isAdminAuthenticated } from "@/lib/admin-auth";
import { getAdminProducts } from "@/services/adminProductService";
import { DeleteProductButton } from "@/components/admin/DeleteProductButton";

export default async function AdminProductsPage() {
  const isAdmin = await isAdminAuthenticated();

  if (!isAdmin) {
    redirect("/admin/login");
  }

  const products = await getAdminProducts();

  return (
    <main className="min-h-screen bg-[#f5f1ea] px-6 pb-20 pt-36">
      <div className="mx-auto max-w-7xl">
        <AdminNav />
        <div className="flex flex-col justify-between gap-5 md:flex-row md:items-center">
          <div>
            <h1 className="text-5xl font-black text-neutral-950">
              Quản lý sản phẩm
            </h1>
            <p className="mt-4 text-neutral-700">
              Thêm, xem và xóa sản phẩm hiển thị trên website.
            </p>
          </div>

          <Link
            href="/admin/products/new"
            className="rounded-full bg-neutral-950 px-6 py-3 text-sm font-semibold text-white"
          >
            Thêm sản phẩm
          </Link>
        </div>

        <div className="mt-10 space-y-5">
          {products.map((product) => (
            <article
              key={product.id}
              className="rounded-[2rem] bg-white p-6 shadow-sm"
            >
              <div className="flex flex-col justify-between gap-5 md:flex-row md:items-start">
                <div className="flex gap-5">
                  {product.image_url && (
                    <img
                      src={product.image_url}
                      alt={product.name}
                      className="h-24 w-24 rounded-2xl object-cover"
                    />
                  )}

                  <div>
                    <h2 className="text-2xl font-black text-neutral-950">
                      {product.name}
                    </h2>

                  <p className="mt-2 text-sm text-neutral-600">
                    /san-pham/{product.slug}
                  </p>

                  <p className="mt-4 text-neutral-700">
                    {product.description}
                  </p>

                  <div className="mt-4 flex flex-wrap gap-2">
                    <span className="rounded-full bg-neutral-100 px-3 py-1 text-sm">
                      {product.category}
                    </span>

                    {product.is_featured && (
                      <span className="rounded-full bg-neutral-950 px-3 py-1 text-sm text-white">
                        Nổi bật
                      </span>
                    )}

                    {!product.is_active && (
                      <span className="rounded-full bg-red-100 px-3 py-1 text-sm text-red-700">
                        Đang ẩn
                      </span>
                    )}
                  </div>
                </div>

                <div className="flex gap-3">
                  <Link
                    href={`/admin/products/${product.id}/edit`}
                    className="rounded-full bg-neutral-950 px-4 py-2 text-sm font-semibold text-white"
                  >
                    Sửa
                  </Link>

                  <DeleteProductButton id={product.id} />
                </div>
              </div>
            </div>
            </article>
          ))}

          {products.length === 0 && (
            <div className="rounded-[2rem] bg-white p-8 text-neutral-600">
              Chưa có sản phẩm nào.
            </div>
          )}
        </div>
      </div>
    </main>
  );
}