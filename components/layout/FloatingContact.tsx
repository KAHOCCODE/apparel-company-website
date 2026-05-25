import { Bot, MessageCircle, Phone } from "lucide-react";
import type { CompanyProfile } from "@/types/company";

type FloatingContactProps = {
  company: CompanyProfile;
};

function normalizePhone(phone: string) {
  return phone.replace(/\s+/g, "");
}

export function FloatingContact({ company }: FloatingContactProps) {
  const phone = normalizePhone(company.hotline);
  const zaloPhone = normalizePhone(company.zalo_phone);

  return (
    <div className="fixed bottom-6 right-4 z-50 flex flex-col gap-3 md:right-6">
      <a
        href={company.messenger_url || "#"}
        className="flex h-11 w-11 items-center justify-center rounded-full bg-white text-neutral-950 shadow-xl transition hover:-translate-y-1"
        aria-label="Chatbot"
      >
        <Bot size={21} />
      </a>

      <a
        href={`https://zalo.me/${zaloPhone}`}
        target="_blank"
        rel="noopener noreferrer"
        className="flex h-11 w-11 items-center justify-center rounded-full bg-white text-neutral-950 shadow-xl transition hover:-translate-y-1"
        aria-label="Zalo"
      >
        <MessageCircle size={21} />
      </a>

      <a
        href={`tel:${phone}`}
        className="flex h-11 w-11 items-center justify-center rounded-full bg-neutral-950 text-white shadow-xl transition hover:-translate-y-1"
        aria-label="Gọi điện"
      >
        <Phone size={21} />
      </a>
    </div>
  );
}