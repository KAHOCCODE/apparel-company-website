import { NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/admin-auth";
import {
  deleteAdminProduct,
  getAdminProductById,
  updateAdminProduct,
} from "@/services/adminProductService";

type RouteProps = {
  params: Promise<{
    id: string;
  }>;
};

export async function GET(_request: Request, { params }: RouteProps) {
  const isAdmin = await isAdminAuthenticated();

  if (!isAdmin) {
    return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
  }

  const { id } = await params;
  const product = await getAdminProductById(id);

  if (!product) {
    return NextResponse.json(
      { message: "Không tìm thấy sản phẩm" },
      { status: 404 }
    );
  }

  return NextResponse.json(product);
}

export async function PATCH(request: Request, { params }: RouteProps) {
  const isAdmin = await isAdminAuthenticated();

  if (!isAdmin) {
    return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
  }

  const { id } = await params;
  const body = await request.json();

  await updateAdminProduct(id, {
    name: body.name,
    slug: body.slug,
    category: body.category,
    material: body.material,
    description: body.description,
    colors: body.colors,
    applications: body.applications,
    imageUrl: body.imageUrl,
    imagePath: body.imagePath,
    isFeatured: body.isFeatured,
    isActive: body.isActive,
  });

  return NextResponse.json({ message: "Đã cập nhật sản phẩm" });
}

export async function DELETE(_request: Request, { params }: RouteProps) {
  const isAdmin = await isAdminAuthenticated();

  if (!isAdmin) {
    return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
  }

  const { id } = await params;

  await deleteAdminProduct(id);

  return NextResponse.json({ message: "Đã xóa sản phẩm" });
}