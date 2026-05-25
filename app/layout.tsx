import type { Metadata } from "next";
import "./globals.css";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { FloatingContact } from "@/components/layout/FloatingContact";

export const metadata: Metadata = {
  title: "FABRIX | Doanh nghiệp may mặc hiện đại",
  description:
    "Website giới thiệu doanh nghiệp may mặc, sản phẩm, công nghệ, năng lực sản xuất, tin tức và tuyển dụng.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="vi" data-scroll-behavior="smooth">
      <body>
        <Header />
        {children}
        <Footer />
        <FloatingContact />
      </body>
    </html>
  );
}