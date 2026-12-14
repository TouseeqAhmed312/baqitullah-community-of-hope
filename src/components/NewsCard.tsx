import { Link } from "@/lib/router-compat";
import { CalendarDays, ArrowRight } from "lucide-react";

export type NewsItem = {
  id: number;
  date: string;
  category: string;
  title: string;
  excerpt: string;
  image: string;
  imageAlt: string;
};

export default function NewsCard({ item }: { item: NewsItem }) {
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-neutral-100 transition-shadow duration-300 hover:shadow-xl">
      <div className="overflow-hidden">
        <img
          src={item.image}
          alt={item.imageAlt}
          loading="lazy"
          className="aspect-[3/2] w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
      </div>
      <div className="flex flex-1 flex-col p-6">
        <div className="flex flex-wrap items-center gap-3 text-sm">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-cream px-3 py-1 font-semibold text-primary">
            <CalendarDays className="h-4 w-4 text-secondary" aria-hidden="true" />
            {item.date}
          </span>
          <span className="rounded-full bg-secondary/10 px-3 py-1 font-semibold text-secondary">
            {item.category}
          </span>
        </div>
        <h3 className="mt-4 text-lg font-bold leading-snug text-primary">{item.title}</h3>
        <p className="mt-3 flex-1 leading-relaxed text-paragraph">{item.excerpt}</p>
        <Link
          to="/news"
          className="mt-5 inline-flex items-center gap-2 font-semibold text-secondary transition-colors hover:text-primary"
        >
          Read More
          <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
        </Link>
      </div>
    </article>
  );
}
