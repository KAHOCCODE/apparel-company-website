import { redirect, notFound } from "next/navigation";
import { isAdminAuthenticated } from "@/lib/admin-auth";
import { ProductForm } from "@/components/admin/ProductForm";
import { getAdminProductById } from "@/services/adminProductService";
import { AdminShell } from "@/components/admin/AdminShell";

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
    <AdminShell
      eyebrow="Sản phẩm"
      title="Sửa sản phẩm"
      description="Cập nhật thông tin sản phẩm đang hiển thị trên website."
    >
      <ProductForm initialData={product} />
    </AdminShell>
  );
}