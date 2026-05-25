import { NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/admin-auth";
import {
  deleteAdminNewsPost,
  getAdminNewsPostById,
  updateAdminNewsPost,
} from "@/services/adminNewsService";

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
  const post = await getAdminNewsPostById(id);

  if (!post) {
    return NextResponse.json(
      { message: "Không tìm thấy bài viết" },
      { status: 404 }
    );
  }

  return NextResponse.json(post);
}

export async function PATCH(request: Request, { params }: RouteProps) {
  const isAdmin = await isAdminAuthenticated();

  if (!isAdmin) {
    return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
  }

  const { id } = await params;
  const body = await request.json();

  await updateAdminNewsPost(id, {
    title: body.title,
    slug: body.slug,
    category: body.category,
    excerpt: body.excerpt,
    content: body.content,
    isFeatured: body.isFeatured,
    isPublished: body.isPublished,
  });

  return NextResponse.json({ message: "Đã cập nhật bài viết" });
}

export async function DELETE(_request: Request, { params }: RouteProps) {
  const isAdmin = await isAdminAuthenticated();

  if (!isAdmin) {
    return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
  }

  const { id } = await params;

  await deleteAdminNewsPost(id);

  return NextResponse.json({ message: "Đã xóa bài viết" });
}