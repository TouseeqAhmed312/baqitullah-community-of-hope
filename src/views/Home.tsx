import { GraduationCap, HeartHandshake, Users, BookOpen, HeartPulse, HandHeart } from "lucide-react";
import { Link } from "@/lib/router-compat";
import { DonateButton, Button } from "@/components/Buttons";
import SectionHeading from "@/components/SectionHeading";
import Statistics from "@/components/Statistics";
import ActivityCard from "@/components/ActivityCard";
import NewsCard from "@/components/NewsCard";
import { TrustBadges } from "@/components/TrustElements";
import { DonateCta } from "@/components/Hero";
import { featuredActivities } from "@/data/activities";
import { newsItems } from "@/data/news";
import { galleryImages } from "@/data/gallery";

const heroImage =
  "https://images.pexels.com/photos/11273200/pexels-photo-11273200.jpeg?auto=compress&cs=tinysrgb&h=650&w=940";

const highlights = [
  { icon: HeartHandshake, label: "Compassion", text: "Care that treats every child and family with dignity." },
  { icon: GraduationCap, label: "Education", text: "Learning opportunities that open doors to the future." },
  { icon: Users, label: "Community Support", text: "Standing beside families in their hardest moments." },
];

const objectives = [
  {
    icon: BookOpen,
    title: "Quality Education",
    text: "Ensuring every child we serve has access to meaningful learning, committed teachers and the tools to succeed.",
  },
  {
    icon: HeartHandshake,
    title: "Orphan Care",
    text: "Providing orphaned children with shelter, nourishment, schooling and the steady love of a supportive community.",
  },
  {
    icon: HeartPulse,
    title: "Healthcare Support",
    text: "Bringing medical care, screenings and health education to children and families who need it most.",
  },
  {
    icon: HandHeart,
    title: "Community Welfare",
    text: "Supporting families with food, essentials and emergency relief so hardship never becomes hopelessness.",
  },
];

export default function Home() {
  const latestNews = [...newsItems].sort((a, b) => b.id - a.id).slice(0, 3);

  return (
    <>
      {/* HERO */}
      <section className="relative overflow-hidden bg-cream">
        <div className="container-site grid items-center gap-12 py-14 lg:grid-cols-2 lg:py-24">
          <div>
            <p className="mb-4 inline-flex items-center gap-2 rounded-full bg-secondary/10 px-4 py-1.5 text-sm font-semibold text-secondary">
              <HandHeart className="h-4 w-4" aria-hidden="true" />
              A Welfare Foundation for Pakistan
            </p>
            <h1 className="text-4xl font-bold leading-tight text-primary sm:text-5xl lg:text-[3.4rem] lg:leading-[1.15]">
              Building Brighter Futures, One Life at a Time
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed">
              Baqitullah Welfare Foundation is committed to supporting vulnerable children and
              families through education, healthcare, orphan care and community welfare initiatives.
            </p>
            <div className="mt-8 flex flex-col gap-4 sm:flex-row">
              <DonateButton />
              <Button to="/sponsor" variant="secondary">
                Sponsor an Orphan
              </Button>
            </div>
            <p className="mt-8 max-w-md border-l-4 border-gold pl-4 text-base font-medium italic text-primary">
              “Together, we can create opportunities, restore hope and build a better tomorrow.”
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm font-semibold text-secondary">
              <Link to="/sponsor" className="inline-flex items-center gap-1.5 hover:text-primary">
                <HeartHandshake className="h-4 w-4" aria-hidden="true" />
                Sponsor an Orphan
              </Link>
              <Link to="/admission" className="inline-flex items-center gap-1.5 hover:text-primary">
                <BookOpen className="h-4 w-4" aria-hidden="true" />
                Apply for Admission
              </Link>
              <Link to="/volunteer" className="inline-flex items-center gap-1.5 hover:text-primary">
                <HandHeart className="h-4 w-4" aria-hidden="true" />
                Become a Volunteer
              </Link>
            </div>
          </div>
          <div className="relative">
            <div className="absolute -inset-4 rounded-[2.5rem] bg-gold/15" aria-hidden="true" />
            <img
              src={heroImage}
              alt="Happy schoolchildren in uniform smiling and studying together in a bright classroom"
              className="relative aspect-[4/3] w-full rounded-[2rem] object-cover shadow-2xl"
            />
          </div>
        </div>
      </section>

      {/* INTRODUCTION */}
      <section className="bg-white py-16 sm:py-20">
        <div className="container-site">
          <SectionHeading
            eyebrow="Welcome"
            title="Welcome to Baqitullah Welfare Foundation"
            subtitle="We exist for one purpose: to make sure no child is left behind because of poverty or circumstance. Through education, care and community support, we help vulnerable children and families rebuild their lives with dignity and hope."
          />
          <div className="grid gap-6 sm:grid-cols-3">
            {highlights.map((h) => (
              <div
                key={h.label}
                className="flex flex-col items-center rounded-2xl bg-cream p-8 text-center transition-transform duration-300 hover:-translate-y-1"
              >
                <span className="flex h-14 w-14 items-center justify-center rounded-full bg-secondary text-white">
                  <h.icon className="h-7 w-7" aria-hidden="true" />
                </span>
                <h3 className="mt-5 text-xl font-bold text-primary">{h.label}</h3>
                <p className="mt-2 leading-relaxed">{h.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* MISSION & VISION */}
      <section className="bg-cream py-16 sm:py-20">
        <div className="container-site">
          <SectionHeading eyebrow="Our Purpose" title="Mission and Vision" />
          <div className="grid gap-8 lg:grid-cols-2">
            <div className="rounded-3xl bg-primary p-10 text-white shadow-lg transition-transform duration-300 hover:-translate-y-1">
              <HeartHandshake className="h-10 w-10 text-gold" aria-hidden="true" />
              <h3 className="mt-5 text-2xl font-bold text-gold">Our Mission</h3>
              <p className="mt-4 text-lg leading-relaxed text-white/90">
                To support vulnerable children and communities by providing opportunities for
                education, healthcare, care and a dignified life.
              </p>
            </div>
            <div className="rounded-3xl bg-white p-10 shadow-lg ring-1 ring-neutral-100 transition-transform duration-300 hover:-translate-y-1">
              <GraduationCap className="h-10 w-10 text-secondary" aria-hidden="true" />
              <h3 className="mt-5 text-2xl font-bold text-primary">Our Vision</h3>
              <p className="mt-4 text-lg leading-relaxed">
                A society where every child has access to education, care, opportunity and a
                brighter future.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* OBJECTIVES */}
      <section className="bg-white py-16 sm:py-20">
        <div className="container-site">
          <SectionHeading
            eyebrow="What We Stand For"
            title="Our Objectives"
            subtitle="Four commitments guide everything we do, from the classroom to the community."
          />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {objectives.map((o) => (
              <div
                key={o.title}
                className="rounded-2xl border border-neutral-100 bg-white p-7 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
              >
                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-secondary/10">
                  <o.icon className="h-6 w-6 text-secondary" aria-hidden="true" />
                </span>
                <h3 className="mt-5 text-lg font-bold text-primary">{o.title}</h3>
                <p className="mt-3 leading-relaxed">{o.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* STATISTICS */}
      <Statistics />

      {/* FEATURED ACTIVITIES */}
      <section className="bg-white py-16 sm:py-20">
        <div className="container-site">
          <SectionHeading
            eyebrow="Our Work"
            title="Featured Activities"
            subtitle="From classrooms to medical camps, our programs put children and families first."
          />
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {featuredActivities.map((a) => (
              <ActivityCard key={a.title} activity={a} />
            ))}
          </div>
          <div className="mt-12 text-center">
            <Button to="/activities" variant="secondary">
              View All Activities
            </Button>
          </div>
        </div>
      </section>

      {/* TRUST */}
      <section className="bg-cream py-16 sm:py-20">
        <div className="container-site">
          <SectionHeading
            eyebrow="Why You Can Give With Confidence"
            title="Our Commitments to You"
          />
          <TrustBadges />
        </div>
      </section>

      {/* GALLERY PREVIEW */}
      <section className="bg-white py-16 sm:py-20">
        <div className="container-site">
          <SectionHeading
            eyebrow="Life at the Foundation"
            title="Moments of Hope"
            subtitle="Sample photographs illustrating our areas of work. Demo imagery — not verified foundation photos."
          />
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
            {galleryImages.slice(0, 4).map((g) => (
              <img
                key={g.src}
                src={g.src}
                alt={g.alt}
                loading="lazy"
                className="aspect-square w-full rounded-2xl object-cover shadow-sm transition-transform duration-300 hover:scale-[1.03]"
              />
            ))}
          </div>
          <div className="mt-10 text-center">
            <Button to="/gallery" variant="secondary">
              Visit the Gallery
            </Button>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-cream py-16 sm:py-20">
        <div className="container-site text-center">
          <h2 className="mx-auto max-w-3xl text-3xl font-bold text-primary sm:text-4xl">
            Your Support Can Change a Life
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-lg leading-relaxed">
            Every contribution helps us move closer to a future where children and families can
            live with dignity and hope.
          </p>
          <div className="mt-9 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <DonateButton />
            <Button to="/contact" variant="secondary">
              Contact Us
            </Button>
          </div>
        </div>
      </section>

      {/* LATEST NEWS */}
      <section className="bg-white py-16 sm:py-20">
        <div className="container-site">
          <SectionHeading
            eyebrow="Stay Informed"
            title="Latest News"
            subtitle="Sample updates shown for layout. Official foundation news will appear here."
          />
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {latestNews.map((n) => (
              <NewsCard key={n.id} item={n} />
            ))}
          </div>
          <div className="mt-12 text-center">
            <Button to="/news" variant="secondary">
              All News & Events
            </Button>
          </div>
        </div>
      </section>

      {/* FINAL DONATION CTA */}
      <DonateCta
        title="Give Today. Change Tomorrow."
        paragraph="Your generosity becomes a meal, a lesson, a check-up, a safe bed — and for one child, a completely different future. Join us in building brighter futures."
        image="https://images.pexels.com/photos/27638656/pexels-photo-27638656.jpeg?auto=compress&cs=tinysrgb&h=650&w=940"
        imageAlt="Joyful group of adults and children embracing diversity outdoors"
      />
    </>
  );
}
