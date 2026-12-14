import { Link } from "@/lib/router-compat";
import { Facebook, Instagram, Youtube, MessageCircle, MapPin, Phone, Mail, Heart } from "lucide-react";
import { useState, type FormEvent } from "react";
import { site, navLinks } from "@/data/site";
import { Logo } from "@/components/TrustElements";
import { useDonationModal } from "@/components/DonationModal";
import { isValidEmail } from "@/utils/validation";
import { saveRecord, emailExists } from "@/utils/storage";

const socialIcons: Record<string, typeof Facebook> = {
  facebook: Facebook,
  instagram: Instagram,
  youtube: Youtube,
  whatsapp: MessageCircle,
};

const importantLinks = [
  { label: "Donate Now", action: "donate" },
  { label: "Orphan Sponsorship", to: "/sponsor" },
  { label: "Apply for Admission", to: "/admission" },
  { label: "Reports & Transparency", to: "/about" },
] as ({ label: string; action: "donate" } | { label: string; to: string })[];

export default function Footer() {
  const { openDonation } = useDonationModal();
  const [newsletterEmail, setNewsletterEmail] = useState("");
  const [newsletterMsg, setNewsletterMsg] = useState<{ ok: boolean; text: string } | null>(null);

  function handleSubscribe(e: FormEvent) {
    e.preventDefault();
    const email = newsletterEmail.trim();
    if (!isValidEmail(email)) {
      setNewsletterMsg({ ok: false, text: "Please enter a valid email address." });
      return;
    }
    if (emailExists("bwf_newsletter", email)) {
      setNewsletterMsg({ ok: false, text: "This email is already subscribed. Thank you!" });
      return;
    }
    const saved = saveRecord("bwf_newsletter", { email }, `BWF-NEWS-${Date.now()}`);
    if (!saved) {
      setNewsletterMsg({ ok: false, text: "Could not subscribe right now. Please try again." });
      return;
    }
    setNewsletterMsg({ ok: true, text: "Subscribed Successfully" });
    setNewsletterEmail("");
  }

  return (
    <footer className="bg-primary text-white">
      <div className="container-site grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
        <div>
          <Logo dark />
          <p className="mt-5 text-sm leading-relaxed text-white/80">
            Baqitullah Welfare Foundation is dedicated to supporting vulnerable children and
            families through education, healthcare, orphan care and community welfare initiatives.
          </p>
          <div className="mt-6 flex gap-3">
            {site.socials.map((s) => {
              const Icon = socialIcons[s.key] ?? Facebook;
              return (
                <a
                  key={s.key}
                  href={s.href}
                  aria-label={s.name}
                  className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 transition-colors hover:bg-gold hover:text-primary"
                >
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </a>
              );
            })}
          </div>
        </div>

        <nav aria-label="Quick links">
          <h3 className="text-lg text-gold">Quick Links</h3>
          <ul className="mt-5 space-y-3 text-sm">
            {navLinks.map((l) => (
              <li key={l.to}>
                <Link to={l.to} className="transition-colors hover:text-gold">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Important links">
          <h3 className="text-lg text-gold">Important Links</h3>
          <ul className="mt-5 space-y-3 text-sm">
            {importantLinks.map((l) => (
              <li key={l.label}>
                {"action" in l ? (
                  <button type="button" onClick={openDonation} className="transition-colors hover:text-gold">
                    {l.label}
                  </button>
                ) : (
                  <Link to={l.to ?? "/"} className="transition-colors hover:text-gold">
                    {l.label}
                  </Link>
                )}
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h3 className="text-lg text-gold">Contact Information</h3>
          <ul className="mt-5 space-y-4 text-sm">
            <li className="flex items-start gap-3">
              <MapPin className="mt-0.5 h-5 w-5 flex-shrink-0 text-gold" aria-hidden="true" />
              <span>
                {site.address.line1}
                <br />
                {site.address.line2}
              </span>
            </li>
            <li className="flex items-center gap-3">
              <Phone className="h-5 w-5 flex-shrink-0 text-gold" aria-hidden="true" />
              <a href={site.phone.href} className="transition-colors hover:text-gold">
                {site.phone.display}
              </a>
            </li>
            <li className="flex items-center gap-3">
              <Mail className="h-5 w-5 flex-shrink-0 text-gold" aria-hidden="true" />
              <a href={site.email.href} className="transition-colors hover:text-gold">
                {site.email.display}
              </a>
            </li>
          </ul>

          <form onSubmit={handleSubscribe} className="mt-6" aria-label="Newsletter subscription">
            <label htmlFor="newsletter-email" className="mb-2 block text-sm font-semibold text-white">
              Subscribe to Our Newsletter
            </label>
            <div className="flex flex-col gap-2 sm:flex-row">
              <input
                id="newsletter-email"
                type="email"
                value={newsletterEmail}
                onChange={(e) => {
                  setNewsletterEmail(e.target.value);
                  setNewsletterMsg(null);
                }}
                placeholder="you@example.com"
                className="w-full rounded-full border border-white/30 bg-white/10 px-4 py-2.5 text-base text-white placeholder:text-white/50 focus:border-gold focus:outline-none"
              />
              <button
                type="submit"
                className="rounded-full bg-gold px-6 py-2.5 text-sm font-bold text-primary transition-colors hover:bg-[#b08e1f]"
              >
                Subscribe
              </button>
            </div>
            {newsletterMsg && (
              <p
                role="status"
                className={`mt-2 text-sm font-semibold ${newsletterMsg.ok ? "text-gold" : "text-white/90"}`}
              >
                {newsletterMsg.text}
              </p>
            )}
          </form>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-site flex flex-col items-center justify-between gap-3 py-5 text-sm text-white/70 sm:flex-row">
          <p>© 2026 Baqitullah Welfare Foundation. All Rights Reserved.</p>
          <p className="flex items-center gap-2">
            Made with <Heart className="h-4 w-4 fill-gold text-gold" aria-hidden="true" /> for a
            brighter tomorrow
          </p>
        </div>
      </div>
    </footer>
  );
}
