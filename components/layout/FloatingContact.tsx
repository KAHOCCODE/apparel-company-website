import { Bot, MessageCircle, Phone } from "lucide-react";

export function FloatingContact() {
  return (
    <div className="fixed bottom-6 right-4 z-50 flex flex-col gap-3 md:right-6">
      <a
        href="#"
        className="flex h-11 w-11 items-center justify-center rounded-full bg-white text-neutral-950 shadow-xl transition hover:-translate-y-1"
        aria-label="Chatbot"
      >
        <Bot size={22} />
      </a>

      <a
        href="https://zalo.me/0900000000"
        className="flex h-11 w-11 items-center justify-center rounded-full bg-white text-neutral-950 shadow-xl transition hover:-translate-y-1"
        aria-label="Zalo"
      >
        <MessageCircle size={22} />
      </a>

      <a
        href="tel:0900000000"
        className="flex h-11 w-11 items-center justify-center rounded-full bg-neutral-950 text-white shadow-xl transition hover:-translate-y-1"
        aria-label="Gọi điện"
      >
        <Phone size={22} />
      </a>
    </div>
  );
}