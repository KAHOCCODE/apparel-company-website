"use client";

import { usePathname } from "next/navigation";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { FloatingContact } from "@/components/layout/FloatingContact";
import type { CompanyProfile } from "@/types/company";

type SiteShellProps = {
  company: CompanyProfile;
  children: React.ReactNode;
};

export function SiteShell({ company, children }: SiteShellProps) {
  const pathname = usePathname();
  const isAdminPage = pathname.startsWith("/admin");

  if (isAdminPage) {
    return <>{children}</>;
  }

  return (
    <>
      <Header logoText={company.logo_text} />
      {children}
      <Footer company={company} />
      <FloatingContact company={company} />
    </>
  );
}