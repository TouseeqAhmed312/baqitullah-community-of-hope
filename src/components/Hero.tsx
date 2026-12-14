import { Heart } from "lucide-react";
import { DonateButton } from "@/components/Buttons";

type PageHeroProps = {
  title: string;
  subtitle?: string;
  image: string;
  imageAlt: string;
};

export function PageHero({ title, subtitle, image, imageAlt }: PageHeroProps) {
  return (
    <section className="relative overflow-hidden">
      <img src={image} alt={imageAlt} className="absolute inset-0 h-full w-full object-cover" />
      <div className="absolute inset-0 bg-primary/80" aria-hidden="true" />
      <div className="container-site relative py-20 text-center sm:py-24">
        <h1 className="text-4xl font-bold text-white sm:text-5xl">{title}</h1>
        <div className="mx-auto mt-5 h-1 w-20 rounded-full bg-gold" aria-hidden="true" />
        {subtitle && (
          <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-white/90">{subtitle}</p>
        )}
      </div>
    </section>
  );
}

export function DonateCta({
  title,
  paragraph,
  image,
  imageAlt,
  secondaryTo,
  secondaryLabel,
}: {
  title: string;
  paragraph: string;
  image: string;
  imageAlt: string;
  secondaryTo?: string;
  secondaryLabel?: string;
}) {
  return (
    <section className="relative overflow-hidden">
      <img src={image} alt={imageAlt} className="absolute inset-0 h-full w-full object-cover" />
      <div className="absolute inset-0 bg-primary/85" aria-hidden="true" />
      <div className="container-site relative flex flex-col items-center py-20 text-center">
        <Heart className="h-10 w-10 fill-gold text-gold" aria-hidden="true" />
        <h2 className="mt-5 max-w-3xl text-3xl font-bold text-white sm:text-4xl">{title}</h2>
        <p className="mt-5 max-w-2xl text-lg leading-relaxed text-white/90">{paragraph}</p>
        <div className="mt-9 flex flex-col items-center gap-4 sm:flex-row">
          <DonateButton />
          {secondaryTo && secondaryLabel && (
            <a
              href={secondaryTo}
              className="inline-flex items-center justify-center rounded-full border-2 border-white bg-transparent px-7 py-3.5 text-base font-bold text-white transition-colors duration-300 hover:bg-white hover:text-primary"
            >
              {secondaryLabel}
            </a>
          )}
        </div>
      </div>
    </section>
  );
}
