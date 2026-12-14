export type Facility = {
  title: string;
  description: string;
  image: string;
  imageAlt: string;
};

export default function FacilityCard({ facility }: { facility: Facility }) {
  return (
    <article className="group overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-neutral-100 transition-shadow duration-300 hover:shadow-xl">
      <div className="overflow-hidden">
        <img
          src={facility.image}
          alt={facility.imageAlt}
          loading="lazy"
          className="aspect-[4/3] w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
      </div>
      <div className="p-6">
        <h3 className="text-xl font-bold text-primary">{facility.title}</h3>
        <p className="mt-3 leading-relaxed text-paragraph">{facility.description}</p>
      </div>
    </article>
  );
}
