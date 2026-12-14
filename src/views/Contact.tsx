import { useState } from "react";
import { MapPin, Phone, Mail, Clock, MessageCircle } from "lucide-react";
import SectionHeading from "@/components/SectionHeading";
import FormBlock from "@/components/FormBlock";
import WhatsAppButton from "@/components/WhatsAppButton";
import { PageHero, DonateCta } from "@/components/Hero";
import { site } from "@/data/site";

const PENDING = "Official details will be published once confirmed.";

const faqs = [
  {
    q: "What is Baqitullah Welfare Foundation?",
    a: "Baqitullah Welfare Foundation is a welfare organization dedicated to supporting vulnerable children and families in Pakistan through education, healthcare, orphan care and community welfare initiatives.",
  },
  {
    q: "How can I support the foundation?",
    a: "You can support us through donations, sponsoring an orphan, volunteering your time or partnering with us on welfare projects. Please use the contact form to get in touch, and our team will respond as soon as possible.",
  },
  {
    q: "How can I sponsor an orphan?",
    a: "Orphan sponsorship details are being finalized. In the meantime, please contact us through the form below and mention 'Orphan Sponsorship' — we will share the program information and next steps with you.",
  },
  {
    q: "How can I apply for admission?",
    a: "The admission process will be announced once enrollment opens. Until then, please send us a message with your details and we will keep you informed about application dates and requirements.",
  },
  {
    q: "How can I contact the foundation?",
    a: "You can reach us through the contact form on this page, by phone or email during office hours, or through WhatsApp. Placeholder contact details shown here will be replaced with official information.",
  },
];

const contactFields = [
  { name: "name", label: "Full Name", required: true, placeholder: "Your full name" },
  { name: "email", label: "Email Address", type: "email" as const, required: true, placeholder: "you@example.com" },
  { name: "phone", label: "Phone Number", type: "tel" as const, required: true, placeholder: "Your phone number" },
  { name: "subject", label: "Subject", required: true, placeholder: "What is your message about?" },
  { name: "message", label: "Message", type: "textarea" as const, required: true, placeholder: "Write your message here…" },
];

const feedbackFields = [
  { name: "name", label: "Name", required: true, placeholder: "Your name" },
  { name: "email", label: "Email", type: "email" as const, required: true, placeholder: "you@example.com" },
  {
    name: "type",
    label: "Feedback Type",
    type: "select" as const,
    required: true,
    options: ["Suggestion", "Complaint", "Compliment", "Report an Issue"],
  },
  { name: "message", label: "Message", type: "textarea" as const, required: true, placeholder: "Share your feedback…" },
];

function FaqItem({ q, a, open, onToggle }: { q: string; a: string; open: boolean; onToggle: () => void }) {
  return (
    <div className="overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-neutral-100">
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={open}
        className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
      >
        <span className="text-base font-bold text-primary sm:text-lg">{q}</span>
        <span
          className={`flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full bg-cream font-heading text-lg font-bold text-secondary transition-transform duration-300 ${
            open ? "rotate-45" : ""
          }`}
          aria-hidden="true"
        >
          +
        </span>
      </button>
      <div
        className={`grid transition-all duration-300 ${open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}
      >
        <div className="overflow-hidden">
          <p className="px-6 pb-6 leading-relaxed">{a}</p>
        </div>
      </div>
    </div>
  );
}

export default function Contact() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <>
      <PageHero
        title="Contact Baqitullah Welfare Foundation"
        subtitle="We would love to hear from you. Contact us for donations, sponsorship, admissions, volunteering and general inquiries."
        image="https://images.pexels.com/photos/8617994/pexels-photo-8617994.jpeg?auto=compress&cs=tinysrgb&h=650&w=940"
        imageAlt="Children raising their hands eagerly in a bright classroom"
      />

      {/* CONTACT INFO */}
      <section className="bg-white py-16 sm:py-20">
        <div className="container-site">
          <SectionHeading
            eyebrow="Get In Touch"
            title="Contact Information"
            subtitle="Reach us by phone, email, WhatsApp or the form below."
          />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
            {(site.contactConfirmed
              ? [
                  { icon: Phone, title: "Phone Number", lines: [site.phone.display] },
                  { icon: Mail, title: "Email Address", lines: [site.email.display] },
                  { icon: MapPin, title: "Office Address", lines: [site.address.line1, site.address.line2] },
                  { icon: MessageCircle, title: "WhatsApp", lines: [site.whatsapp.display] },
                ]
              : [
                  { icon: Phone, title: "Phone Number", lines: [PENDING] },
                  { icon: Mail, title: "Email Address", lines: [PENDING] },
                  { icon: MapPin, title: "Office Address", lines: [PENDING] },
                  { icon: MessageCircle, title: "WhatsApp", lines: [PENDING] },
                ]
            ).map((c) => (
              <div
                key={c.title}
                className="rounded-2xl bg-cream p-7 text-center transition-transform duration-300 hover:-translate-y-1"
              >
                <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-secondary text-white">
                  <c.icon className="h-6 w-6" aria-hidden="true" />
                </span>
                <h3 className="mt-4 text-lg font-bold text-primary">{c.title}</h3>
                {c.lines.map((l) => (
                  <p key={l} className="mt-1">
                    {l}
                  </p>
                ))}
              </div>
            ))}
            <div className="rounded-2xl bg-cream p-7 text-center">
              <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-secondary text-white">
                <Clock className="h-6 w-6" aria-hidden="true" />
              </span>
              <h3 className="mt-4 text-lg font-bold text-primary">Office Hours</h3>
              {site.officeHours.map((h) => (
                <p key={h.days} className="mt-1">
                  {h.days}: {h.time}
                </p>
              ))}
            </div>
          </div>

          <div className="mt-10 flex justify-center">
            <WhatsAppButton />
          </div>
        </div>
      </section>

      {/* CONTACT FORM + FEEDBACK */}
      <section className="bg-cream py-16 sm:py-20">
        <div className="container-site grid gap-10 lg:grid-cols-2">
          <div className="rounded-3xl bg-white p-8 shadow-sm ring-1 ring-neutral-100 sm:p-10">
            <SectionHeading
              align="left"
              eyebrow="Send a Message"
              title="Contact Form"
              subtitle="Fill in the form and our team will get back to you."
            />
            <FormBlock
              formName="Contact form"
              fields={contactFields}
              submitLabel="Send Message"
              storageKey="bwf_contacts"
              successTitle="Thank you! Your message has been received. Our team will contact you."
              successMessage="(Demo submission — your message is saved in this browser only.)"
            />
          </div>
          <div className="rounded-3xl bg-white p-8 shadow-sm ring-1 ring-neutral-100 sm:p-10">
            <SectionHeading
              align="left"
              eyebrow="We're Listening"
              title="Feedback"
              subtitle="Your suggestions and concerns help us serve better."
            />
            <FormBlock
              formName="Feedback form"
              fields={feedbackFields}
              submitLabel="Submit Feedback"
              storageKey="bwf_contacts"
              successTitle="Feedback Received"
              successMessage="Thank you for taking the time to share your thoughts with us. (Demo submission — no feedback was actually sent.)"
            />
          </div>
        </div>
      </section>

      {/* MAP PLACEHOLDER */}
      <section className="bg-white py-16 sm:py-20">
        <div className="container-site">
          <SectionHeading
            eyebrow="Find Us"
            title="Our Location"
            subtitle="Visit our office."
          />
          {site.mapEmbedUrl ? (
            <div className="mx-auto max-w-4xl overflow-hidden rounded-3xl shadow-sm ring-1 ring-neutral-100">
              <iframe title="Baqitullah Welfare Foundation office location" src={site.mapEmbedUrl} className="h-[400px] w-full" loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
            </div>
          ) : (
          <div className="mx-auto flex max-w-4xl flex-col items-center rounded-3xl border-2 border-dashed border-secondary/40 bg-cream px-8 py-20 text-center">
            <MapPin className="h-14 w-14 text-secondary" aria-hidden="true" />
            <h3 className="mt-5 text-2xl font-bold text-primary">Official location will be updated soon.</h3>
          </div>
          )}
        </div>
      </section>

      {/* FAQS */}
      <section className="bg-cream py-16 sm:py-20">
        <div className="container-site">
          <SectionHeading
            eyebrow="Common Questions"
            title="Frequently Asked Questions"
            subtitle="Quick answers to the questions we hear most often."
          />
          <div className="mx-auto max-w-3xl space-y-4">
            {faqs.map((f, i) => (
              <FaqItem
                key={f.q}
                q={f.q}
                a={f.a}
                open={openFaq === i}
                onToggle={() => setOpenFaq(openFaq === i ? null : i)}
              />
            ))}
          </div>
          <div className="mt-12 flex justify-center">
            <WhatsAppButton />
          </div>
        </div>
      </section>

      <DonateCta
        title="Your Message Could Start Something Wonderful"
        paragraph="Reach out today — whether to give, to volunteer or to ask a question, we're glad you're here."
        image="https://images.pexels.com/photos/6647175/pexels-photo-6647175.jpeg?auto=compress&cs=tinysrgb&h=650&w=940"
        imageAlt="Group of smiling volunteers in front of a van on a sunny day"
      />
    </>
  );
}
