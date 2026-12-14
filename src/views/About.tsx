import { GraduationCap, HeartHandshake, HeartPulse, HandHeart, Target, Eye, Landmark, ShieldCheck, Users } from "lucide-react";
import { Link } from "@/lib/router-compat";
import SectionHeading from "@/components/SectionHeading";
import { PageHero, DonateCta } from "@/components/Hero";
import { TrustBadges } from "@/components/TrustElements";

const values = [
  {
    icon: HeartHandshake,
    title: "Compassion",
    text: "We lead with empathy, treating every child and family with the dignity they deserve.",
  },
  {
    icon: ShieldCheck,
    title: "Integrity",
    text: "We hold ourselves to the highest standards of honesty and responsible stewardship.",
  },
  {
    icon: Users,
    title: "Community",
    text: "We work hand in hand with local families, volunteers and partners to create lasting change.",
  },
  {
    icon: GraduationCap,
    title: "Opportunity",
    text: "We believe education and skills unlock a future that poverty can never close.",
  },
];

const overview = [
  { icon: Target, title: "Our Approach", text: "Child-focused, community-driven programs designed around real needs rather than assumptions." },
  { icon: Eye, title: "Our Promise", text: "Open communication with donors and families, and a commitment to responsible use of every contribution." },
  { icon: Landmark, title: "Our Structure", text: "A governed foundation led by a board and management team — details to be published as they are confirmed." },
];

export default function About() {
  return (
    <>
      <PageHero
        title="About Us"
        subtitle="Learn who we are, what we stand for and the future we are working to build."
        image="https://images.pexels.com/photos/9090746/pexels-photo-9090746.jpeg?auto=compress&cs=tinysrgb&h=650&w=940"
        imageAlt="Volunteer guiding a group of children in an outdoor community activity"
      />

      {/* INTRODUCTION */}
      <section className="bg-white py-16 sm:py-20">
        <div className="container-site grid items-center gap-12 lg:grid-cols-2">
          <img
            src="https://images.pexels.com/photos/8618066/pexels-photo-8618066.jpeg?auto=compress&cs=tinysrgb&h=650&w=940"
            alt="Schoolchildren reading and writing together in a bright classroom"
            className="aspect-[4/3] w-full rounded-[2rem] object-cover shadow-lg"
          />
          <div>
            <SectionHeading
              align="left"
              eyebrow="Who We Are"
              title="A Foundation Built on Compassion"
            />
            <div className="space-y-4 leading-relaxed">
              <p>
                Baqitullah Welfare Foundation is a welfare organization dedicated to serving
                vulnerable children and families across Pakistan. We believe that every child —
                regardless of the circumstances they were born into — deserves education, care and
                the chance to dream.
              </p>
              <p>
                Our work brings together education support, orphan care, healthcare assistance and
                community welfare projects under one roof, so that help reaches the people who
                need it in the moments they need it most.
              </p>
              <p className="font-semibold text-primary">
                Official foundation registration details, history and leadership information will
                be published here once confirmed.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* HISTORY */}
      <section className="bg-cream py-16 sm:py-20">
        <div className="container-site">
          <SectionHeading
            eyebrow="Our Story"
            title="Our History"
            subtitle="This is an editable placeholder section. The foundation's founding story, key milestones and dates will be added once verified information is available."
          />
          <div className="mx-auto max-w-3xl rounded-3xl border-2 border-dashed border-secondary/40 bg-white p-10 text-center">
            <Landmark className="mx-auto h-12 w-12 text-secondary" aria-hidden="true" />
            <h3 className="mt-4 text-xl font-bold text-primary">History Placeholder</h3>
            <p className="mt-3 leading-relaxed">
              The story of how Baqitullah Welfare Foundation began — its founding vision, early
              steps and milestones — will be shared here. We choose not to invent history, only to
              tell it truthfully.
            </p>
          </div>
        </div>
      </section>

      {/* MISSION & VISION */}
      <section className="bg-white py-16 sm:py-20">
        <div className="container-site">
          <SectionHeading eyebrow="Our Purpose" title="Mission and Vision" />
          <div className="grid gap-8 lg:grid-cols-2">
            <div className="rounded-3xl bg-primary p-10 text-white shadow-lg">
              <Target className="h-10 w-10 text-gold" aria-hidden="true" />
              <h3 className="mt-5 text-2xl font-bold text-gold">Our Mission</h3>
              <p className="mt-4 text-lg leading-relaxed text-white/90">
                To support vulnerable children and communities by providing opportunities for
                education, healthcare, care and a dignified life.
              </p>
            </div>
            <div className="rounded-3xl bg-cream p-10 shadow-lg ring-1 ring-neutral-100">
              <Eye className="h-10 w-10 text-secondary" aria-hidden="true" />
              <h3 className="mt-5 text-2xl font-bold text-primary">Our Vision</h3>
              <p className="mt-4 text-lg leading-relaxed">
                A society where every child has access to education, care, opportunity and a
                brighter future.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* GOALS & OBJECTIVES */}
      <section className="bg-cream py-16 sm:py-20">
        <div className="container-site">
          <SectionHeading
            eyebrow="Looking Forward"
            title="Goals and Objectives"
            subtitle="The commitments that shape our programs and priorities."
          />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { icon: GraduationCap, t: "Quality Education", d: "Access to learning that prepares children for life." },
              { icon: HeartHandshake, t: "Orphan Care", d: "Safety, schooling and family-style care for orphaned children." },
              { icon: HeartPulse, t: "Healthcare Support", d: "Medical assistance and health education for families." },
              { icon: HandHeart, t: "Community Welfare", d: "Relief and support that restores dignity in hardship." },
            ].map((g) => (
              <div key={g.t} className="rounded-2xl bg-white p-7 shadow-sm ring-1 ring-neutral-100">
                <g.icon className="h-8 w-8 text-secondary" aria-hidden="true" />
                <h3 className="mt-4 text-lg font-bold text-primary">{g.t}</h3>
                <p className="mt-2 leading-relaxed">{g.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CHAIRMAN MESSAGE */}
      <section className="bg-white py-16 sm:py-20">
        <div className="container-site grid items-center gap-12 lg:grid-cols-[380px_1fr]">
          <div className="relative mx-auto w-full max-w-sm">
            <img
              src="https://images.pexels.com/photos/4975607/pexels-photo-4975607.jpeg?auto=compress&cs=tinysrgb&h=650&w=940"
              alt="Placeholder portrait for the Chairman's message"
              className="aspect-[4/5] w-full rounded-[2rem] object-cover shadow-lg"
            />
            <span className="absolute -bottom-4 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-gold px-5 py-2 text-xs font-bold text-primary">
              Placeholder Image
            </span>
          </div>
          <div>
            <SectionHeading align="left" eyebrow="Leadership" title="Chairman's Message" />
            <blockquote className="space-y-4 text-lg leading-relaxed">
              <p className="italic">
                “This is an editable placeholder message. When the Chairman's official statement is
                provided, it will appear here in his own words — a personal message about why this
                foundation exists and the future it is building for Pakistan's children.”
              </p>
            </blockquote>
            <p className="mt-6 font-semibold text-primary">
              Chairman / President — Name Placeholder
            </p>
          </div>
        </div>
      </section>

      {/* ORGANIZATIONAL OVERVIEW */}
      <section className="bg-cream py-16 sm:py-20">
        <div className="container-site">
          <SectionHeading
            eyebrow="How We Work"
            title="Organizational Overview"
            subtitle="An honest picture of our structure. Governance details will be expanded as they are confirmed."
          />
          <div className="grid gap-6 lg:grid-cols-3">
            {overview.map((o) => (
              <div key={o.title} className="rounded-2xl bg-white p-8 shadow-sm ring-1 ring-neutral-100">
                <o.icon className="h-9 w-9 text-secondary" aria-hidden="true" />
                <h3 className="mt-4 text-xl font-bold text-primary">{o.title}</h3>
                <p className="mt-3 leading-relaxed">{o.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* VALUES */}
      <section className="bg-white py-16 sm:py-20">
        <div className="container-site">
          <SectionHeading eyebrow="What Guides Us" title="Our Values" />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((v) => (
              <div
                key={v.title}
                className="rounded-2xl bg-cream p-7 text-center transition-transform duration-300 hover:-translate-y-1"
              >
                <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-secondary text-white">
                  <v.icon className="h-7 w-7" aria-hidden="true" />
                </span>
                <h3 className="mt-5 text-lg font-bold text-primary">{v.title}</h3>
                <p className="mt-2 leading-relaxed">{v.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* VOLUNTEER */}
      <section className="bg-primary py-16 sm:py-20">
        <div className="container-site flex flex-col items-center text-center">
          <HandHeart className="h-10 w-10 text-gold" aria-hidden="true" />
          <h2 className="mt-5 max-w-2xl text-3xl font-bold text-white sm:text-4xl">
            Give Your Time. Change a Life.
          </h2>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-white/90">
            Volunteers are the heartbeat of our work. Whether you can teach, help at medical
            camps, or support community events, your time can make a real difference.
          </p>
          <Link
            to="/volunteer"
            className="mt-8 inline-flex items-center justify-center gap-2 rounded-full bg-gold px-7 py-3.5 text-base font-bold text-primary transition-colors duration-300 hover:bg-[#b08e1f]"
          >
            <HandHeart className="h-5 w-5" aria-hidden="true" />
            Become a Volunteer
          </Link>
        </div>
      </section>

      {/* TRUST */}
      <section className="bg-cream py-16">
        <div className="container-site">
          <TrustBadges />
        </div>
      </section>

      <DonateCta
        title="Be Part of the Story"
        paragraph="Every act of generosity writes a new chapter in a child's life. Support the foundation today."
        image="https://images.pexels.com/photos/6646952/pexels-photo-6646952.jpeg?auto=compress&cs=tinysrgb&h=650&w=940"
        imageAlt="Volunteers packing food and aid boxes during a charity drive"
        secondaryTo="/contact"
        secondaryLabel="Contact Us"
      />
    </>
  );
}
