import { NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/admin-auth";
import {
  createAdminJobPost,
  getAdminJobPosts,
} from "@/services/adminCareerService";

export async function GET() {
  const isAdmin = await isAdminAuthenticated();

  if (!isAdmin) {
    return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
  }

  const jobs = await getAdminJobPosts();

  return NextResponse.json(jobs);
}

export async function POST(request: Request) {
  const isAdmin = await isAdminAuthenticated();

  if (!isAdmin) {
    return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
  }

  const body = await request.json();

  await createAdminJobPost({
    title: body.title,
    slug: body.slug,
    department: body.department,
    location: body.location,
    employmentType: body.employmentType,
    experience: body.experience,
    quantity: body.quantity,
    description: body.description,
    requirements: body.requirements,
    benefits: body.benefits,
    isFeatured: body.isFeatured,
    isActive: body.isActive,
  });

  return NextResponse.json({ message: "Đã thêm tin tuyển dụng" });
}