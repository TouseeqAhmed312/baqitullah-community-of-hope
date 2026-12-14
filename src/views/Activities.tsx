import { HandHeart, HeartHandshake, GraduationCap } from "lucide-react";
import { Link } from "@/lib/router-compat";
import SectionHeading from "@/components/SectionHeading";
import ActivityCard from "@/components/ActivityCard";
import { PageHero, DonateCta } from "@/components/Hero";
import { Button } from "@/components/Buttons";
import { activities } from "@/data/activities";

export default function Activities() {
  return (
    <>
      <PageHero
        title="Activities & Projects"
        subtitle="Practical, hands-on programs that bring education, health, care and hope to the people who need them most."
        image="https://images.pexels.com/photos/6646952/pexels-photo-6646952.jpeg?auto=compress&cs=tinysrgb&h=650&w=940"
        imageAlt="Volunteers packing food and aid boxes during a charity drive"
      />

      <section className="bg-white py-16 sm:py-20">
        <div className="container-site">
          <SectionHeading
            eyebrow="What We Do"
            title="Our Activities"
            subtitle="Each program is designed around a simple question: what does this child or family need to live with dignity?"
          />
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {activities.map((a) => (
              <ActivityCard key={a.title} activity={a} />
            ))}
          </div>

          <div className="mt-14 flex flex-wrap items-center justify-center gap-4 rounded-3xl bg-cream p-8 text-center sm:justify-between sm:text-left">
            <p className="max-w-xl text-lg font-semibold text-primary">
              Want to do more than learn about our work? Sponsor a child or apply for admission
              today.
            </p>
            <div className="flex flex-col gap-3 sm:flex-row">
              <Link
                to="/sponsor"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-secondary px-7 py-3 text-base font-bold text-white transition-colors duration-300 hover:bg-primary"
              >
                <HeartHandshake className="h-5 w-5" aria-hidden="true" />
                Sponsor an Orphan
              </Link>
              <Link
                to="/admission"
                className="inline-flex items-center justify-center gap-2 rounded-full border-2 border-secondary bg-white px-7 py-3 text-base font-bold text-secondary transition-colors duration-300 hover:bg-secondary hover:text-white"
              >
                <GraduationCap className="h-5 w-5" aria-hidden="true" />
                Apply for Admission
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-cream py-16 sm:py-20">
        <div className="container-site grid items-center gap-12 lg:grid-cols-2">
          <img
            src="https://images.pexels.com/photos/6646923/pexels-photo-6646923.jpeg?auto=compress&cs=tinysrgb&h=650&w=940"
            alt="Volunteers distributing food and drinks at an outdoor charity event"
            className="aspect-[4/3] w-full rounded-[2rem] object-cover shadow-lg"
          />
          <div>
            <SectionHeading
              align="left"
              eyebrow="Our Promise"
              title="Our Commitment to Community Development"
            />
            <div className="space-y-4 leading-relaxed">
              <p>
                We believe lasting change grows from within a community. That is why our projects
                are built alongside local families, volunteers and partners — listening first,
                then acting together.
              </p>
              <p>
                From the classroom to the clinic to the food distribution line, our commitment is
                the same: serve with dignity, act with integrity and never lose sight of the
                individual lives behind every program.
              </p>
              <p className="flex items-center gap-2 font-semibold text-primary">
                <HandHeart className="h-5 w-5 text-secondary" aria-hidden="true" />
                Every project is an open invitation for you to join us.
              </p>
            </div>
            <div className="mt-8 flex flex-col gap-4 sm:flex-row">
              <Button to="/gallery" variant="secondary">
                See Our Work in Photos
              </Button>
              <Link
                to="/volunteer"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-secondary px-7 py-3 text-base font-bold text-white transition-colors duration-300 hover:bg-primary"
              >
                <HandHeart className="h-5 w-5" aria-hidden="true" />
                Become a Volunteer
              </Link>
            </div>
          </div>
        </div>
      </section>

      <DonateCta
        title="Support an Activity Today"
        paragraph="Choose a cause close to your heart and help us carry it further. Your support turns plans into programs."
        image="https://images.pexels.com/photos/27638656/pexels-photo-27638656.jpeg?auto=compress&cs=tinysrgb&h=650&w=940"
        imageAlt="Joyful group of adults and children gathered outdoors"
      />
    </>
  );
}
