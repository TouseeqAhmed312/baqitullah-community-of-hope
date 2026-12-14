import { MessageCircle } from "lucide-react";
import { site } from "@/data/site";

const cls =
  "inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-secondary px-7 py-3.5 text-base font-bold text-white transition-colors duration-300 hover:bg-primary";

export default function WhatsAppButton() {
  // Only link out once the official WhatsApp number is confirmed (site.contactConfirmed).
  if (!site.contactConfirmed) {
    return (
      <div className="flex flex-col items-center gap-2 text-center">
        <span aria-disabled="true" className={`${cls} cursor-not-allowed opacity-60 hover:bg-secondary`}>
          <MessageCircle className="h-5 w-5" aria-hidden="true" />
          Contact Us on WhatsApp
        </span>
        <p className="text-sm">Official WhatsApp number will be published once confirmed.</p>
      </div>
    );
  }
  return (
    <a href={site.whatsapp.href} target="_blank" rel="noopener noreferrer" className={cls}>
      <MessageCircle className="h-5 w-5" aria-hidden="true" />
      Contact Us on WhatsApp
    </a>
  );
}
