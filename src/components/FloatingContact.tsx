import { MessageCircle, Phone } from "lucide-react";
import { site } from "@/data/site";

export default function FloatingContact() {
  return (
    <div className="pointer-events-none fixed bottom-5 right-5 z-40 flex flex-col gap-3">
      <a
        href={site.phone.href}
        aria-label="Call us"
        className="pointer-events-auto flex h-14 w-14 items-center justify-center rounded-full bg-primary text-white shadow-lg transition-transform duration-200 hover:scale-110"
      >
        <Phone className="h-6 w-6" aria-hidden="true" />
      </a>
      <a
        href={site.whatsapp.href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with us on WhatsApp"
        className="pointer-events-auto flex h-14 w-14 items-center justify-center rounded-full bg-secondary text-white shadow-lg transition-transform duration-200 hover:scale-110"
      >
        <MessageCircle className="h-6 w-6" aria-hidden="true" />
      </a>
    </div>
  );
}
