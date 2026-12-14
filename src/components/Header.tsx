import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "@/lib/router-compat";
import { Menu, X, Phone, Mail } from "lucide-react";
import { site, navLinks } from "@/data/site";
import { Logo, TrustBadges } from "@/components/TrustElements";
import { DonateButton } from "@/components/Buttons";

function TopBar() {
  return (
    <div className="hidden bg-primary text-white lg:block">
      <div className="container-site flex items-center justify-between py-2 text-sm">
        <div className="flex items-center gap-6">
          <a href={site.phone.href} className="flex items-center gap-2 transition-colors hover:text-gold">
            <Phone className="h-4 w-4" aria-hidden="true" />
            {site.phone.display}
          </a>
          <a href={site.email.href} className="flex items-center gap-2 transition-colors hover:text-gold">
            <Mail className="h-4 w-4" aria-hidden="true" />
            {site.email.display}
          </a>
        </div>
        <DonateButton className="!px-5 !py-2 !text-sm" />
      </div>
    </div>
  );
}

export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [location.pathname]);

  const linkClass = ({ isActive }: { isActive: boolean }) =>
    `whitespace-nowrap rounded-full px-2.5 py-2 text-[15px] font-semibold transition-colors 2xl:px-4 duration-200 ${
      isActive ? "bg-white/15 text-gold" : "text-white hover:text-gold"
    }`;

  return (
    <header className="sticky top-0 z-50">
      <TopBar />
      <div
        className={`bg-primary shadow-md transition-shadow duration-300 ${
          scrolled ? "shadow-lg shadow-black/20" : ""
        }`}
      >
        <div className="container-site flex h-[76px] items-center justify-between gap-4">
          <Link to="/" aria-label="Baqitullah Welfare Foundation — Home">
            <Logo dark />
          </Link>

          <nav className="hidden items-center gap-1 xl:flex" aria-label="Main navigation">
            {navLinks.map((l) => (
              <NavLink key={l.to} to={l.to} className={linkClass}>
                {l.label}
              </NavLink>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <DonateButton className="!px-4 !py-2 !text-xs sm:!px-6 sm:!py-2.5 sm:!text-[15px]" />
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/30 text-white transition-colors hover:bg-white/10 xl:hidden"
              aria-expanded={open}
              aria-label={open ? "Close menu" : "Open menu"}
            >
              {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>

        {open && (
          <nav
            className="border-t border-white/10 bg-primary pb-6 pt-2 xl:hidden"
            aria-label="Mobile navigation"
          >
            <div className="container-site flex flex-col gap-1">
              {navLinks.map((l) => (
                <NavLink
                  key={l.to}
                  to={l.to}
                  className={({ isActive }) =>
                    `rounded-xl px-4 py-3 text-base font-semibold transition-colors ${
                      isActive ? "bg-white/15 text-gold" : "text-white hover:bg-white/10"
                    }`
                  }
                >
                  {l.label}
                </NavLink>
              ))}
              <DonateButton className="mt-4 w-full sm:hidden" />
            </div>
          </nav>
        )}
      </div>
    </header>
  );
}

export { TrustBadges };
