import { useState } from "react";
import { Megaphone, CalendarDays, CalendarCheck2, History } from "lucide-react";
import SectionHeading from "@/components/SectionHeading";
import NewsCard from "@/components/NewsCard";
import { PageHero, DonateCta } from "@/components/Hero";
import { newsCategories, newsItems, upcomingEvents, previousEvents, announcements } from "@/data/news";

function FilterBar({ value, onChange }: { value: string; onChange: (v: string) => void }) {
  return (
    <div className="mb-12 flex flex-wrap justify-center gap-2 rounded-full bg-cream p-2 sm:mx-auto sm:w-fit">
      {newsCategories.map((c) => (
        <button
          key={c}
          type="button"
          onClick={() => onChange(c)}
          className={`rounded-full px-5 py-2.5 text-sm font-semibold transition-colors duration-200 ${
            value === c ? "bg-secondary text-white shadow" : "text-primary hover:bg-secondary/10"
          }`}
          aria-pressed={value === c}
        >
          {c}
        </button>
      ))}
    </div>
  );
}

export default function News() {
  const [filter, setFilter] = useState("All");

  const filtered =
    filter === "All" ? newsItems : newsItems.filter((n) => n.category === filter);

  return (
    <>
      <PageHero
        title="News & Events"
        subtitle="Updates, upcoming gatherings and announcements from around the foundation."
        image="https://images.pexels.com/photos/8618015/pexels-photo-8618015.jpeg?auto=compress&cs=tinysrgb&h=650&w=940"
        imageAlt="Children participating actively in a colorful school classroom"
      />

      {/* LATEST NEWS + FILTER */}
      <section className="bg-white py-16 sm:py-20">
        <div className="container-site">
          <SectionHeading
            eyebrow="Stay Informed"
            title="Latest News"
            subtitle="All items below are clearly labelled sample content for layout purposes."
          />
          <FilterBar value={filter} onChange={setFilter} />
          {filtered.length > 0 ? (
            <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {filtered.map((n) => (
                <NewsCard key={n.id} item={n} />
              ))}
            </div>
          ) : (
            <p className="py-12 text-center text-lg">No news in this category yet.</p>
          )}
        </div>
      </section>

      {/* UPCOMING / PREVIOUS EVENTS */}
      <section className="bg-cream py-16 sm:py-20">
        <div className="container-site grid gap-10 lg:grid-cols-2">
          <div className="rounded-3xl bg-white p-10 shadow-sm ring-1 ring-neutral-100">
            <div className="flex items-center gap-3">
              <span className="flex h-12 w-12 items-center justify-center rounded-full bg-secondary/10">
                <CalendarDays className="h-6 w-6 text-secondary" aria-hidden="true" />
              </span>
              <h2 className="text-2xl font-bold text-primary">Upcoming Events</h2>
            </div>
            <ul className="mt-8 space-y-6">
              {upcomingEvents.map((e) => (
                <li key={e.title} className="border-l-4 border-gold pl-5">
                  <p className="text-sm font-semibold uppercase tracking-wide text-secondary">{e.date}</p>
                  <h3 className="mt-1 text-lg font-bold text-primary">{e.title}</h3>
                  <p className="mt-1 leading-relaxed">{e.description}</p>
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-3xl bg-white p-10 shadow-sm ring-1 ring-neutral-100">
            <div className="flex items-center gap-3">
              <span className="flex h-12 w-12 items-center justify-center rounded-full bg-secondary/10">
                <History className="h-6 w-6 text-secondary" aria-hidden="true" />
              </span>
              <h2 className="text-2xl font-bold text-primary">Previous Events</h2>
            </div>
            <ul className="mt-8 space-y-6">
              {previousEvents.map((e) => (
                <li key={e.title} className="border-l-4 border-neutral-200 pl-5">
                  <p className="text-sm font-semibold uppercase tracking-wide text-paragraph">{e.date}</p>
                  <h3 className="mt-1 text-lg font-bold text-primary">{e.title}</h3>
                  <p className="mt-1 leading-relaxed">{e.description}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* ANNOUNCEMENTS */}
      <section className="bg-primary py-16">
        <div className="container-site">
          <div className="mx-auto max-w-3xl rounded-3xl bg-white/5 p-10 ring-1 ring-white/10">
            <div className="flex items-center justify-center gap-3">
              <Megaphone className="h-7 w-7 text-gold" aria-hidden="true" />
              <h2 className="text-2xl font-bold text-white">Announcements</h2>
            </div>
            <ul className="mt-8 space-y-4">
              {announcements.map((a) => (
                <li key={a} className="flex items-start gap-3 rounded-2xl bg-white/5 p-5 text-white/90">
                  <CalendarCheck2 className="mt-0.5 h-5 w-5 flex-shrink-0 text-gold" aria-hidden="true" />
                  <span className="leading-relaxed">{a}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <DonateCta
        title="Be the Reason Behind the Next Story"
        paragraph="The best news is a life changed. Support the foundation and be part of what happens next."
        image="https://images.pexels.com/photos/18449721/pexels-photo-18449721.jpeg?auto=compress&cs=tinysrgb&h=650&w=940"
        imageAlt="Volunteer interacting with children in a village school setting"
      />
    </>
  );
}
