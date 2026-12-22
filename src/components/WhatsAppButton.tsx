import { MessageCircle } from "lucide-react";

const WHATSAPP_NUMBER = "254741247188";
const WHATSAPP_MESSAGE = encodeURIComponent(
  "Hi Simon, I visited your portfolio and would like to connect!"
);

export function WhatsAppButton() {
  return (
    <a
      href={`https://wa.me/${WHATSAPP_NUMBER}?text=${WHATSAPP_MESSAGE}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp (0741247188)"
      title="Chat on WhatsApp"
      className="no-print fixed bottom-6 left-6 z-40 group inline-flex items-center gap-2 rounded-full bg-[#25D366] hover:bg-[#20bd5a] text-white px-3.5 py-3 shadow-lg shadow-emerald-900/25 hover:scale-105 active:scale-95 transition-all"
    >
      <MessageCircle className="w-5 h-5 fill-current" />
      <span className="hidden sm:inline text-sm font-semibold pr-1">
        WhatsApp
      </span>
    </a>
  );
}
