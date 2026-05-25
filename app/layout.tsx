import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { FloatingContact } from "@/components/layout/FloatingContact";
import { getCompanyProfile } from "@/services/companyService";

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
        <Header logoText={company.logo_text} />
        {children}
        <Footer company={company} />
        <FloatingContact company={company} />
      </body>
    </html>
  );
}