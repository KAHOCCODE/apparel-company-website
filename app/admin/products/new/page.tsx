import { AdminNav } from "@/components/admin/AdminNav";
import { redirect } from "next/navigation";
import { isAdminAuthenticated } from "@/lib/admin-auth";
import { ProductForm } from "@/components/admin/ProductForm";

export default async function NewProductPage() {
  const isAdmin = await isAdminAuthenticated();

  if (!isAdmin) {
    redirect("/admin/login");
  }

  return (
    <main className="min-h-screen bg-[#f5f1ea] px-6 pb-20 pt-36">
      <div className="mx-auto max-w-4xl">
        <AdminNav />
        <h1 className="text-5xl font-black text-neutral-950">
          Thêm sản phẩm
        </h1>

        <p className="mt-4 text-neutral-700">
          Nhập thông tin sản phẩm để hiển thị trên website.
        </p>

        <div className="mt-10">
          <ProductForm />
        </div>
      </div>
    </main>
  );
}