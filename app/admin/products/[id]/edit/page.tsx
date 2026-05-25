import { AdminNav } from "@/components/admin/AdminNav";
import { redirect, notFound } from "next/navigation";
import { isAdminAuthenticated } from "@/lib/admin-auth";
import { ProductForm } from "@/components/admin/ProductForm";
import { getAdminProductById } from "@/services/adminProductService";

type EditProductPageProps = {
  params: Promise<{
    id: string;
  }>;
};

export default async function EditProductPage({
  params,
}: EditProductPageProps) {
  const isAdmin = await isAdminAuthenticated();

  if (!isAdmin) {
    redirect("/admin/login");
  }

  const { id } = await params;
  const product = await getAdminProductById(id);

  if (!product) {
    notFound();
  }

  return (
    <main className="min-h-screen bg-[#f5f1ea] px-6 pb-20 pt-36">
      <div className="mx-auto max-w-4xl">
        <AdminNav />
        <h1 className="text-5xl font-black text-neutral-950">
          Sửa sản phẩm
        </h1>

        <p className="mt-4 text-neutral-700">
          Cập nhật thông tin sản phẩm đang hiển thị trên website.
        </p>

        <div className="mt-10">
          <ProductForm initialData={product} />
        </div>
      </div>
    </main>
  );
}