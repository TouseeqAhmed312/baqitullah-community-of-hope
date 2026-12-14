import { useState } from "react";
import { Info } from "lucide-react";
import SectionHeading from "@/components/SectionHeading";
import GalleryGrid from "@/components/GalleryGrid";
import { PageHero } from "@/components/Hero";
import { galleryCategories, galleryImages } from "@/data/gallery";

export default function Gallery() {
  const [active, setActive] = useState("All");

  const filtered =
    active === "All" ? galleryImages : galleryImages.filter((g) => g.category === active);

  return (
    <>
      <PageHero
        title="Gallery"
        subtitle="Moments of learning, care and community from our areas of work."
        image="https://images.pexels.com/photos/8617934/pexels-photo-8617934.jpeg?auto=compress&cs=tinysrgb&h=650&w=940"
        imageAlt="Joyful school children interacting and studying together in a bright classroom"
      />

      <section className="bg-white py-16 sm:py-20">
        <div className="container-site">
          <SectionHeading
            eyebrow="Photo Collection"
            title="Explore Our Gallery"
            subtitle="Filter by category and select any photograph to view it larger."
          />

          <div className="mb-10 flex justify-center">
            <div className="flex flex-wrap justify-center gap-2 rounded-full bg-cream p-2">
              {galleryCategories.map((c) => (
                <button
                  key={c}
                  type="button"
                  onClick={() => setActive(c)}
                  className={`rounded-full px-5 py-2.5 text-sm font-semibold transition-colors duration-200 ${
                    active === c
                      ? "bg-secondary text-white shadow"
                      : "text-primary hover:bg-secondary/10"
                  }`}
                  aria-pressed={active === c}
                >
                  {c}
                </button>
              ))}
            </div>
          </div>

          {filtered.length > 0 ? (
            <GalleryGrid images={filtered} />
          ) : (
            <p className="py-16 text-center text-lg">No photographs in this category yet.</p>
          )}

          <div className="mx-auto mt-14 flex max-w-3xl items-start gap-3 rounded-2xl bg-cream p-6">
            <Info className="mt-0.5 h-5 w-5 flex-shrink-0 text-secondary" aria-hidden="true" />
            <p className="text-sm leading-relaxed">
              The photographs in this gallery are clearly identified demo imagery used to
              illustrate our areas of work. They are stock photographs and do not depict verified
              foundation events. Verified photos will replace them as they become available.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
