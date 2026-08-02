import { MessageCircle } from "lucide-react";

export default function WhatsAppButton() {
  return (
    <a
      href="https://wa.me/919000000000?text=Hi%2C%20I%27d%20like%20to%20know%20more%20about%20your%20services."
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp"
      className="group fixed bottom-5 right-5 z-40 flex h-14 w-14 items-center justify-center gap-2 overflow-hidden rounded-full bg-[#25D366] px-[15px] text-white shadow-lg transition-all duration-300 ease-architect hover:w-[168px]"
    >
      <MessageCircle size={24} className="shrink-0" aria-hidden="true" />
      <span className="whitespace-nowrap text-sm font-medium opacity-0 transition-opacity duration-200 group-hover:opacity-100">
        Chat With Us
      </span>
    </a>
  );
}
