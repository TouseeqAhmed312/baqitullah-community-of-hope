import { Building2 } from "lucide-react";
import SectionHeading from "@/components/SectionHeading";
import FacilityCard from "@/components/FacilityCard";
import { PageHero, DonateCta } from "@/components/Hero";
import { Button } from "@/components/Buttons";
import { facilities } from "@/data/facilities";

export default function Facilities() {
  return (
    <>
      <PageHero
        title="Our Facilities"
        subtitle="The spaces we are building so every child has somewhere safe to learn, eat, play and grow."
        image="https://images.pexels.com/photos/8617994/pexels-photo-8617994.jpeg?auto=compress&cs=tinysrgb&h=650&w=940"
        imageAlt="Children raising their hands eagerly in a bright classroom"
      />

      <section className="bg-white py-16 sm:py-20">
        <div className="container-site">
          <SectionHeading
            eyebrow="Campus & Services"
            title="Facilities for Every Need"
            subtitle="Each facility below is presented as planned or in development. Confirmed operational status and details will be updated as they become available."
          />
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {facilities.map((f) => (
              <FacilityCard key={f.title} facility={f} />
            ))}
          </div>
        </div>
      </section>

      <section className="bg-cream py-16 sm:py-20">
        <div className="container-site grid items-center gap-12 lg:grid-cols-2">
          <div>
            <SectionHeading
              align="left"
              eyebrow="The Road Ahead"
              title="Building Better Opportunities for Every Child"
            />
            <div className="space-y-4 leading-relaxed">
              <p>
                Behind every facility on this page is a simple goal: to remove a barrier between a
                child and their potential. A classroom removes the barrier of access. A dining
                hall removes the barrier of hunger. A library removes the barrier of opportunity.
              </p>
              <p>
                As these facilities move from plan to reality, this page will be updated with
                confirmed details, photographs and progress. We would rather show you an honest
                work in progress than a polished promise.
              </p>
            </div>
            <div className="mt-8 flex items-center gap-3 rounded-2xl bg-white p-6 shadow-sm ring-1 ring-neutral-100">
              <Building2 className="h-9 w-9 flex-shrink-0 text-secondary" aria-hidden="true" />
              <p className="font-semibold text-primary">
                Facility status shown is sample content and will be confirmed by the foundation.
              </p>
            </div>
            <div className="mt-8">
              <Button to="/contact" variant="primary">
                Contact Us
              </Button>
            </div>
          </div>
          <img
            src="https://images.pexels.com/photos/9572477/pexels-photo-9572477.jpeg?auto=compress&cs=tinysrgb&h=650&w=940"
            alt="Students studying peacefully among library bookshelves"
            className="aspect-[4/3] w-full rounded-[2rem] object-cover shadow-lg"
          />
        </div>
      </section>

      <DonateCta
        title="Help Build These Spaces"
        paragraph="Brick by brick, book by book, meal by meal — your support turns these plans into places children can call their own."
        image="https://images.pexels.com/photos/8466773/pexels-photo-8466773.jpeg?auto=compress&cs=tinysrgb&h=650&w=940"
        imageAlt="Group of children enjoying a meal together"
      />
    </>
  );
}
