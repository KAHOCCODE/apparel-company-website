import { NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/admin-auth";
import {
  deleteAdminJobPost,
  getAdminJobPostById,
  updateAdminJobPost,
} from "@/services/adminCareerService";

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
  const job = await getAdminJobPostById(id);

  if (!job) {
    return NextResponse.json(
      { message: "Không tìm thấy tin tuyển dụng" },
      { status: 404 }
    );
  }

  return NextResponse.json(job);
}

export async function PATCH(request: Request, { params }: RouteProps) {
  const isAdmin = await isAdminAuthenticated();

  if (!isAdmin) {
    return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
  }

  const { id } = await params;
  const body = await request.json();

  await updateAdminJobPost(id, {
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

  return NextResponse.json({ message: "Đã cập nhật tin tuyển dụng" });
}

export async function DELETE(_request: Request, { params }: RouteProps) {
  const isAdmin = await isAdminAuthenticated();

  if (!isAdmin) {
    return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
  }

  const { id } = await params;

  await deleteAdminJobPost(id);

  return NextResponse.json({ message: "Đã xóa tin tuyển dụng" });
}