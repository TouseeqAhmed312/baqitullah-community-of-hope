import type { ReactNode } from "react";
import { Link } from "@/lib/router-compat";
import { Heart } from "lucide-react";
import { useDonationModal } from "@/components/DonationModal";

type BaseProps = {
  children: ReactNode;
  href?: string;
  to?: string;
  className?: string;
};

const base =
  "inline-flex items-center justify-center gap-2 rounded-full px-7 py-3.5 text-base font-bold transition-colors duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2";

const variants = {
  primary: "bg-secondary text-white hover:bg-primary",
  secondary:
    "bg-white text-secondary border-2 border-secondary hover:bg-secondary hover:text-white",
  donate: "bg-gold text-primary hover:bg-[#b08e1f]",
  outlineLight:
    "bg-transparent text-white border-2 border-white hover:bg-white hover:text-primary",
};

type Variant = keyof typeof variants;

function classesFor(variant: Variant, className?: string) {
  return `${base} ${variants[variant]} ${className ?? ""}`;
}

export function Button({ children, href, to, variant = "primary", className }: BaseProps & { variant?: Variant }) {
  const cls = classesFor(variant, className);
  if (to) {
    return (
      <Link to={to} className={cls}>
        {children}
      </Link>
    );
  }
  return (
    <a href={href ?? "#"} className={cls}>
      {children}
    </a>
  );
}

export function DonateButton({ className }: { className?: string }) {
  const { openDonation } = useDonationModal();
  return (
    <button
      type="button"
      onClick={openDonation}
      className={`${classesFor("donate")} xl:whitespace-nowrap ${className ?? ""}`}
    >
      <Heart className="h-5 w-5 fill-primary" aria-hidden="true" />
      Donate Now
    </button>
  );
}
