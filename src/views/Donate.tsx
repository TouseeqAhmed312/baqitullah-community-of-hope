import { useEffect } from "react";
import { useDonationModal } from "@/components/DonationModal";
import { PageHero } from "@/components/Hero";
import SectionHeading from "@/components/SectionHeading";
import { TrustBadges } from "@/components/TrustElements";

export default function Donate() {
  const { openDonation } = useDonationModal();

  useEffect(() => {
    openDonation();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <>
      <PageHero
        title="Donate Now"
        subtitle="Your generosity becomes education, care and hope for vulnerable children and families."
        image="https://images.pexels.com/photos/6646952/pexels-photo-6646952.jpeg?auto=compress&cs=tinysrgb&h=650&w=940"
        imageAlt="Volunteers packing food and aid boxes during a charity drive"
      />
      <section className="bg-cream py-16 sm:py-20">
        <div className="container-site">
          <SectionHeading
            eyebrow="Give With Confidence"
            title="Your Donation, Their Future"
            subtitle="The donation form has opened for you. If it was closed, use the button below to reopen it. Every submission on this website is a demonstration only."
          />
          <div className="text-center">
            <button
              type="button"
              onClick={openDonation}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-gold px-9 py-3.5 text-base font-bold text-primary transition-colors duration-300 hover:bg-[#b08e1f]"
            >
              Open Donation Form
            </button>
          </div>
          <div className="mt-14">
            <TrustBadges />
          </div>
        </div>
      </section>
    </>
  );
}
