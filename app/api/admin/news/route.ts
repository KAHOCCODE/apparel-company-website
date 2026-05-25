import { NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/admin-auth";
import {
  createAdminNewsPost,
  getAdminNewsPosts,
} from "@/services/adminNewsService";

export async function GET() {
  const isAdmin = await isAdminAuthenticated();

  if (!isAdmin) {
    return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
  }

  const posts = await getAdminNewsPosts();

  return NextResponse.json(posts);
}

export async function POST(request: Request) {
  const isAdmin = await isAdminAuthenticated();

  if (!isAdmin) {
    return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
  }

  const body = await request.json();

  await createAdminNewsPost({
    title: body.title,
    slug: body.slug,
    category: body.category,
    excerpt: body.excerpt,
    content: body.content,
    isFeatured: body.isFeatured,
    isPublished: body.isPublished,
  });

  return NextResponse.json({ message: "Đã thêm bài viết" });
}