import { MessageCircle } from "lucide-react";

export function FloatingWhatsApp() {
  return (
    <a
      href="https://wa.me/10000000000?text=Hi%20Corevix%20Kitchen%20Remodelers%2C%20I%20would%20like%20a%20free%20kitchen%20remodeling%20estimate."
      target="_blank"
      rel="noreferrer"
      aria-label="Send project details on WhatsApp"
      className="focus-ring fixed bottom-5 right-5 z-50 grid h-14 w-14 place-items-center rounded-full bg-[#25D366] text-white shadow-[0_18px_45px_rgba(37,211,102,0.35)] transition hover:-translate-y-1"
    >
      <MessageCircle className="h-6 w-6" />
    </a>
  );
}
