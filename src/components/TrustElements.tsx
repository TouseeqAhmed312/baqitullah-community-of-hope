import { Heart, Sparkles, GraduationCap, Users } from "lucide-react";

export function Logo({ dark = false }: { dark?: boolean }) {
  return (
    <span className="flex items-center gap-3">
      <span className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-full bg-gold">
        <Heart className="h-6 w-6 fill-primary text-primary" aria-hidden="true" />
      </span>
      <span className={`font-heading font-bold leading-tight ${dark ? "text-white" : "text-primary"}`}>
        <span className="block text-base tracking-wide sm:text-lg">BAQITULLAH</span>
        <span className={`block text-[11px] font-semibold tracking-[0.22em] ${dark ? "text-gold" : "text-secondary"}`}>
          WELFARE FOUNDATION
        </span>
      </span>
    </span>
  );
}

const badges = [
  { icon: Sparkles, title: "Payment Security", text: "Your donations are handled with care and secure processes." },
  { icon: GraduationCap, title: "Transparency Commitment", text: "We are committed to open, honest reporting on every contribution." },
  { icon: Users, title: "Community Trust", text: "Built together with the communities and families we serve." },
];

export function TrustBadges({ className = "" }: { className?: string }) {
  return (
    <div className={`grid gap-6 sm:grid-cols-3 ${className}`}>
      {badges.map((b) => (
        <div
          key={b.title}
          className="flex items-start gap-4 rounded-2xl border border-neutral-100 bg-white p-6 shadow-sm transition-shadow duration-300 hover:shadow-md"
        >
          <span className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-full bg-secondary/10">
            <b.icon className="h-5 w-5 text-secondary" aria-hidden="true" />
          </span>
          <div>
            <h3 className="text-base font-bold text-primary">{b.title}</h3>
            <p className="mt-1 text-sm leading-relaxed text-paragraph">{b.text}</p>
          </div>
        </div>
      ))}
    </div>
  );
}
