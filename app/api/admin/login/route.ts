import { NextResponse } from "next/server";

export async function POST(request: Request) {
  const { password } = await request.json();

  if (!process.env.ADMIN_PASSWORD || !process.env.ADMIN_SESSION_TOKEN) {
    return NextResponse.json(
      { message: "Thiếu cấu hình admin" },
      { status: 500 }
    );
  }

  if (password !== process.env.ADMIN_PASSWORD) {
    return NextResponse.json(
      { message: "Mật khẩu không đúng" },
      { status: 401 }
    );
  }

  const response = NextResponse.json({ message: "Đăng nhập thành công" });

  response.cookies.set("admin_session", process.env.ADMIN_SESSION_TOKEN, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 60 * 60 * 24,
  });

  return response;
}