import type { CompanyProfile } from "@/types/company";

type FooterProps = {
  company: CompanyProfile;
};

export function Footer({ company }: FooterProps) {
  return (
    <footer className="bg-neutral-950 px-6 py-12 text-white">
      <div className="mx-auto grid max-w-7xl gap-8 md:grid-cols-4">
        <div>
          <h3 className="text-2xl font-black">{company.logo_text}</h3>
          <p className="mt-4 text-sm leading-6 text-neutral-400">
            {company.short_description}
          </p>
        </div>

        <div>
          <h4 className="font-semibold">Công ty</h4>
          <ul className="mt-4 space-y-2 text-sm text-neutral-400">
            <li>Về chúng tôi</li>
            <li>Năng lực sản xuất</li>
            <li>Công nghệ</li>
            <li>Bền vững</li>
          </ul>
        </div>

        <div>
          <h4 className="font-semibold">Thông tin</h4>
          <ul className="mt-4 space-y-2 text-sm text-neutral-400">
            <li>Sản phẩm</li>
            <li>Tin tức</li>
            <li>Tuyển dụng</li>
            <li>Ứng tuyển</li>
          </ul>
        </div>

        <div>
          <h4 className="font-semibold">Liên hệ</h4>
          <ul className="mt-4 space-y-2 text-sm text-neutral-400">
            <li>Zalo: {company.zalo_phone}</li>
            <li>Hotline: {company.hotline}</li>
            <li>Email: {company.email}</li>
            <li>Địa chỉ: {company.address}</li>
          </ul>
        </div>
      </div>

      <div className="mx-auto mt-10 max-w-7xl border-t border-white/10 pt-6 text-sm text-neutral-500">
        © 2026 {company.company_name}. All rights reserved.
      </div>
    </footer>
  );
}