import { NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/admin-auth";
import { supabaseAdmin } from "@/lib/supabase-admin";

function createSafeFileName(fileName: string) {
  const extension = fileName.split(".").pop();
  const nameWithoutExtension = fileName.replace(/\.[^/.]+$/, "");

  const safeName = nameWithoutExtension
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/đ/g, "d")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");

  return `${safeName}-${Date.now()}.${extension}`;
}

export async function POST(request: Request) {
  const isAdmin = await isAdminAuthenticated();

  if (!isAdmin) {
    return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
  }

  const formData = await request.formData();
  const file = formData.get("file");

  if (!(file instanceof File)) {
    return NextResponse.json(
      { message: "Không tìm thấy file ảnh" },
      { status: 400 }
    );
  }

  const allowedTypes = ["image/jpeg", "image/png", "image/webp"];

  if (!allowedTypes.includes(file.type)) {
    return NextResponse.json(
      { message: "Chỉ hỗ trợ JPG, PNG hoặc WEBP" },
      { status: 400 }
    );
  }

  const maxSize = 3 * 1024 * 1024;

  if (file.size > maxSize) {
    return NextResponse.json(
      { message: "Ảnh không được vượt quá 3MB" },
      { status: 400 }
    );
  }

  const safeFileName = createSafeFileName(file.name);
  const filePath = `products/${safeFileName}`;

  const { error } = await supabaseAdmin.storage
    .from("product-images")
    .upload(filePath, file, {
      cacheControl: "3600",
      upsert: false,
      contentType: file.type,
    });

  if (error) {
    return NextResponse.json({ message: error.message }, { status: 500 });
  }

  const { data } = supabaseAdmin.storage
    .from("product-images")
    .getPublicUrl(filePath);

  return NextResponse.json({
    imageUrl: data.publicUrl,
    imagePath: filePath,
  });
}