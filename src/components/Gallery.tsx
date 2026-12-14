import { Link } from "@/lib/router-compat";
import { ArrowRight } from "lucide-react";
import type { GalleryImage } from "@/components/GalleryGrid";

export default function Gallery({ images }: { images: GalleryImage[] }) {
  return (
    <div className="columns-1 gap-5 sm:columns-2 lg:columns-3">
      {images.map((img) => (
        <figure key={img.src} className="group relative mb-5 break-inside-avoid overflow-hidden rounded-2xl">
          <img
            src={img.src}
            alt={img.alt}
            loading="lazy"
            className="w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
          <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-primary/85 to-transparent p-4 text-sm font-semibold text-white opacity-0 transition-opacity duration-300 group-hover:opacity-100">
            {img.alt}
          </figcaption>
        </figure>
      ))}
    </div>
  );
}

export function GalleryLink() {
  return (
    <Link
      to="/gallery"
      className="inline-flex items-center gap-2 font-semibold text-secondary transition-colors hover:text-primary"
    >
      View Gallery
      <ArrowRight className="h-4 w-4" aria-hidden="true" />
    </Link>
  );
}
