import Link from "next/link";
import { redirect } from "next/navigation";
import { isAdminAuthenticated } from "@/lib/admin-auth";
import { getAdminProducts } from "@/services/adminProductService";
import { DeleteProductButton } from "@/components/admin/DeleteProductButton";
import { AdminShell } from "@/components/admin/AdminShell";

export const dynamic = "force-dynamic";

export default async function AdminProductsPage() {
  const isAdmin = await isAdminAuthenticated();

  if (!isAdmin) {
    redirect("/admin/login");
  }

  const products = await getAdminProducts();

  return (
    <AdminShell
      eyebrow="Sản phẩm"
      title="Quản lý sản phẩm"
      description="Thêm, sửa, xóa và ẩn hiện sản phẩm giới thiệu trên website."
    >
      <div className="mb-5 flex justify-end">
        <Link
          href="/admin/products/new"
          className="rounded-full bg-neutral-950 px-5 py-3 text-sm font-bold text-white"
        >
          Thêm sản phẩm
        </Link>
      </div>

      <div className="space-y-4">
        {products.map((product) => (
          <article
            key={product.id}
            className="rounded-[1.5rem] border border-neutral-200 bg-white p-5 shadow-sm sm:rounded-[2rem] sm:p-6"
          >
            <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-start">
              <div className="flex min-w-0 flex-col gap-4 sm:flex-row">
                {product.image_url && (
                  <img
                    src={product.image_url}
                    alt={product.name}
                    className="h-32 w-full rounded-2xl object-cover sm:h-24 sm:w-24"
                  />
                )}

                <div className="min-w-0">
                  <h2 className="text-2xl font-black text-neutral-950">
                    {product.name}
                  </h2>

                  <p className="mt-2 break-all text-sm text-neutral-600">
                    /san-pham/{product.slug}
                  </p>

                  <p className="mt-4 leading-7 text-neutral-700">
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
              </div>

              <div className="flex shrink-0 gap-3">
                <Link
                  href={`/admin/products/${product.id}/edit`}
                  className="rounded-full bg-neutral-950 px-4 py-2 text-sm font-bold text-white"
                >
                  Sửa
                </Link>

                <DeleteProductButton id={product.id} />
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
    </AdminShell>
  );
}