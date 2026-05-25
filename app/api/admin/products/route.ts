import { NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/admin-auth";
import {
  createAdminProduct,
  getAdminProducts,
} from "@/services/adminProductService";

export async function GET() {
  const isAdmin = await isAdminAuthenticated();

  if (!isAdmin) {
    return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
  }

  const products = await getAdminProducts();

  return NextResponse.json(products);
}

export async function POST(request: Request) {
  const isAdmin = await isAdminAuthenticated();

  if (!isAdmin) {
    return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
  }

  const body = await request.json();

  await createAdminProduct({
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

  return NextResponse.json({ message: "Đã thêm sản phẩm" });
}