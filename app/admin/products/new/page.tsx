import { redirect } from "next/navigation";
import { isAdminAuthenticated } from "@/lib/admin-auth";
import { ProductForm } from "@/components/admin/ProductForm";
import { AdminShell } from "@/components/admin/AdminShell";

export default async function NewProductPage() {
  const isAdmin = await isAdminAuthenticated();

  if (!isAdmin) {
    redirect("/admin/login");
  }

  return (
    <AdminShell
      eyebrow="Sản phẩm"
      title="Thêm sản phẩm"
      description="Nhập thông tin sản phẩm để hiển thị trên website."
    >
      <ProductForm />
    </AdminShell>
  );
}