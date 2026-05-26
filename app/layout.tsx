import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";
import { getCompanyProfile } from "@/services/companyService";
import { SiteShell } from "@/components/layout/SiteShell";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Website doanh nghiệp may mặc",
  description:
    "Website giới thiệu doanh nghiệp may mặc, sản phẩm, công nghệ, năng lực sản xuất, tin tức và tuyển dụng.",
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  const company = await getCompanyProfile();

  return (
    <html lang="vi" data-scroll-behavior="smooth">
      <body>
        <SiteShell company={company}>{children}</SiteShell>
      </body>
    </html>
  );
}