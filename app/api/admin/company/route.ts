import { NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/admin-auth";
import {
  getAdminCompanyProfile,
  updateAdminCompanyProfile,
} from "@/services/adminCompanyService";

export async function GET() {
  const isAdmin = await isAdminAuthenticated();

  if (!isAdmin) {
    return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
  }

  const profile = await getAdminCompanyProfile();

  return NextResponse.json(profile);
}

export async function PATCH(request: Request) {
  const isAdmin = await isAdminAuthenticated();

  if (!isAdmin) {
    return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
  }

  const body = await request.json();

  await updateAdminCompanyProfile({
    companyName: body.companyName,
    logoText: body.logoText,
    heroBadge: body.heroBadge,
    heroTitle: body.heroTitle,
    heroDescription: body.heroDescription,
    shortDescription: body.shortDescription,
    hotline: body.hotline,
    zaloPhone: body.zaloPhone,
    email: body.email,
    address: body.address,
    facebookUrl: body.facebookUrl,
    messengerUrl: body.messengerUrl,
    googleMapUrl: body.googleMapUrl,
  });

  return NextResponse.json({ message: "Đã cập nhật thông tin công ty" });
}