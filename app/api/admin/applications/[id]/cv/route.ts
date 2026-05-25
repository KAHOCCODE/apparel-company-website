import { NextResponse } from "next/server";
import { supabaseAdmin } from "@/lib/supabase-admin";
import { isAdminAuthenticated } from "@/lib/admin-auth";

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

  const { data: application, error } = await supabaseAdmin
    .from("job_applications")
    .select("cv_url, cv_file_name")
    .eq("id", id)
    .single();

  if (error || !application) {
    return NextResponse.json(
      { message: "Không tìm thấy hồ sơ ứng tuyển" },
      { status: 404 }
    );
  }

  if (!application.cv_url) {
    return NextResponse.json(
      { message: "Ứng viên chưa tải CV" },
      { status: 404 }
    );
  }

  const { data: signedUrlData, error: signedUrlError } =
    await supabaseAdmin.storage
      .from("candidate-cvs")
      .createSignedUrl(application.cv_url, 60 * 5);

  if (signedUrlError || !signedUrlData?.signedUrl) {
    return NextResponse.json(
      { message: "Không thể tạo link xem CV" },
      { status: 500 }
    );
  }

  return NextResponse.redirect(signedUrlData.signedUrl);
}