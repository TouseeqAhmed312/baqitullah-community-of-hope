import { Link } from "@/lib/router-compat";
import { ArrowRight } from "lucide-react";

export type Activity = {
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  category?: string;
};

export default function ActivityCard({ activity }: { activity: Activity }) {
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-neutral-100 transition-shadow duration-300 hover:shadow-xl">
      <div className="overflow-hidden">
        <img
          src={activity.image}
          alt={activity.imageAlt}
          loading="lazy"
          className="aspect-[3/2] w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
      </div>
      <div className="flex flex-1 flex-col p-6">
        {activity.category && (
          <p className="mb-2 text-xs font-semibold uppercase tracking-[0.15em] text-secondary">
            {activity.category}
          </p>
        )}
        <h3 className="text-xl font-bold text-primary">{activity.title}</h3>
        <p className="mt-3 flex-1 leading-relaxed text-paragraph">{activity.description}</p>
        <Link
          to="/activities"
          className="mt-5 inline-flex items-center gap-2 font-semibold text-secondary transition-colors hover:text-primary"
        >
          Learn More
          <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
        </Link>
      </div>
    </article>
  );
}
