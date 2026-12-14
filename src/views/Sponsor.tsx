import { useState, type FormEvent } from "react";
import { HeartHandshake, ShieldCheck, GraduationCap, HeartPulse } from "lucide-react";
import SectionHeading from "@/components/SectionHeading";
import { PageHero, DonateCta } from "@/components/Hero";
import FormSuccess from "@/components/FormSuccess";
import { FormInput, FormSelect, FormTextarea } from "@/components/FormFields";
import { isValidEmail, isValidPhone, isValidPositiveNumber, isValidPositiveInteger } from "@/utils/validation";
import { saveRecord } from "@/utils/storage";
import { generateDemoId } from "@/utils/generateDemoId";

type FormState = {
  name: string;
  phone: string;
  email: string;
  city: string;
  type: string;
  amount: string;
  children: string;
  message: string;
};

const initial: FormState = { name: "", phone: "", email: "", city: "", type: "", amount: "", children: "", message: "" };

export default function Sponsor() {
  const [form, setForm] = useState<FormState>(initial);
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});
  const [success, setSuccess] = useState<{ id: string; date: string } | null>(null);

  const set = (p: Partial<FormState>) => setForm((prev) => ({ ...prev, ...p }));

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const err: Partial<Record<keyof FormState, string>> = {};
    if (!form.name.trim()) err.name = "Sponsor name is required.";
    if (!form.phone.trim()) err.phone = "Phone number is required.";
    else if (!isValidPhone(form.phone)) err.phone = "Please enter a valid phone number.";
    if (form.email.trim() && !isValidEmail(form.email)) err.email = "Please enter a valid email address.";
    if (!form.city.trim()) err.city = "City is required.";
    if (!form.type) err.type = "Please choose a sponsorship type.";
    if (!form.amount.trim()) err.amount = "Monthly amount is required.";
    else if (!isValidPositiveNumber(form.amount)) err.amount = "Please enter a valid positive amount in PKR.";
    if (!form.children.trim()) err.children = "Number of children is required.";
    else if (!isValidPositiveInteger(form.children)) err.children = "Please enter a positive whole number.";
    setErrors(err);
    if (Object.keys(err).length > 0) return;

    const id = generateDemoId("bwf_sponsorships", "BWF-SPONSOR-DEMO");
    const saved = saveRecord("bwf_sponsorships", { ...form }, id);
    if (!saved) {
      setErrors({ name: "Could not save your submission. Please try again." });
      return;
    }
    setSuccess({ id, date: new Date().toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" }) });
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  return (
    <>
      <PageHero
        title="Become a Child Sponsor"
        subtitle="Your monthly support can help provide children with education, food, clothing, healthcare and opportunities for a brighter future."
        image="https://images.pexels.com/photos/11273200/pexels-photo-11273200.jpeg?auto=compress&cs=tinysrgb&h=650&w=940"
        imageAlt="Happy schoolchildren in uniform learning together in a classroom"
      />

      <section className="bg-white py-16 sm:py-20">
        <div className="container-site">
          <SectionHeading
            eyebrow="Why Sponsor"
            title="What Your Sponsorship Provides"
            subtitle="A monthly commitment is the most powerful way to support a child — it gives the foundation a stable base to plan education, nutrition and care around."
          />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { icon: GraduationCap, t: "Education", d: "School fees, books, uniforms and learning support." },
              { icon: HeartHandshake, t: "Nourishment", d: "Regular, balanced meals that keep children healthy." },
              { icon: ShieldCheck, t: "Safe Care", d: "A protected, supervised environment to grow in." },
              { icon: HeartPulse, t: "Healthcare", d: "Check-ups and medical support when needed." },
            ].map((c) => (
              <div key={c.t} className="rounded-2xl bg-cream p-7 text-center">
                <span className="mx-auto flex h-13 w-13 items-center justify-center rounded-full bg-secondary p-3 text-white">
                  <c.icon className="h-6 w-6" aria-hidden="true" />
                </span>
                <h3 className="mt-4 text-lg font-bold text-primary">{c.t}</h3>
                <p className="mt-2 leading-relaxed">{c.d}</p>
              </div>
            ))}
          </div>

          <div className="mx-auto mt-12 max-w-3xl rounded-2xl border-2 border-dashed border-secondary/40 bg-cream p-6 text-center">
            <p className="text-sm font-semibold text-primary">Child Profile — Placeholder</p>
            <p className="mt-2 text-sm leading-relaxed">
              To protect children's privacy, this website does not display children's real names,
              photographs or personal stories. Sponsorship is arranged confidentially through the
              foundation.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-cream py-16 sm:py-20">
        <div className="container-site">
          <SectionHeading
            eyebrow="Take the First Step"
            title="Sponsorship Request Form"
            subtitle="Submit your details and our team will contact you to complete the sponsorship process. No payment is collected through this form."
          />
          <div className="mx-auto max-w-3xl rounded-3xl bg-white p-8 shadow-lg ring-1 ring-neutral-100 sm:p-10">
            {success ? (
              <FormSuccess
                title="Thank You! Our Team Will Contact You."
                message="Your sponsorship request has been received. This is a demo form — no child has been assigned yet and no payment has been collected."
                receiptLabel="Request Reference"
                receiptValue={success.id}
                details={[
                  { label: "Sponsor Name", value: form.name },
                  { label: "Sponsorship Type", value: form.type },
                  { label: "Monthly Amount", value: `PKR ${Number(form.amount).toLocaleString()}` },
                  { label: "Number of Children", value: form.children },
                  { label: "Submission Date", value: success.date },
                ]}
                notice="This is a demo submission for layout purposes only."
                onReset={() => {
                  setForm(initial);
                  setSuccess(null);
                }}
                resetLabel="Submit Another Request"
                printLabel="Print Request Summary"
              />
            ) : (
              <form onSubmit={handleSubmit} noValidate>
                <div className="grid gap-5 sm:grid-cols-2">
                  <FormInput
                    label="Sponsor Name"
                    required
                    placeholder="Your full name"
                    value={form.name}
                    error={errors.name}
                    onChange={(e) => set({ name: e.target.value })}
                  />
                  <FormInput
                    label="Phone Number"
                    required
                    type="tel"
                    inputMode="tel"
                    placeholder="e.g. 0300 0000000"
                    value={form.phone}
                    error={errors.phone}
                    onChange={(e) => set({ phone: e.target.value })}
                  />
                  <FormInput
                    label="Email Address (Optional)"
                    type="email"
                    placeholder="you@example.com"
                    value={form.email}
                    error={errors.email}
                    onChange={(e) => set({ email: e.target.value })}
                  />
                  <FormInput
                    label="City"
                    required
                    placeholder="Your city"
                    value={form.city}
                    error={errors.city}
                    onChange={(e) => set({ city: e.target.value })}
                  />
                  <FormSelect
                    label="Sponsorship Type"
                    required
                    options={["Full Sponsorship", "Education Only", "Food Only", "Monthly Support"]}
                    value={form.type}
                    error={errors.type}
                    onChange={(e) => set({ type: e.target.value })}
                  />
                  <FormInput
                    label="Monthly Amount (PKR)"
                    required
                    inputMode="numeric"
                    placeholder="e.g. 5000"
                    value={form.amount}
                    error={errors.amount}
                    onChange={(e) => set({ amount: e.target.value.replace(/[^0-9]/g, "") })}
                  />
                  <FormInput
                    label="Number of Children"
                    required
                    inputMode="numeric"
                    placeholder="e.g. 1"
                    value={form.children}
                    error={errors.children}
                    onChange={(e) => set({ children: e.target.value.replace(/[^0-9]/g, "") })}
                  />
                </div>
                <div className="mt-5">
                  <FormTextarea
                    label="Message (Optional)"
                    rows={5}
                    placeholder="Anything you would like the foundation to know…"
                    value={form.message}
                    onChange={(e) => set({ message: e.target.value })}
                  />
                </div>
                <button
                  type="submit"
                  className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-secondary px-8 py-3.5 text-base font-bold text-white transition-colors duration-300 hover:bg-primary sm:w-auto"
                >
                  <HeartHandshake className="h-5 w-5" aria-hidden="true" />
                  Submit Sponsorship Request
                </button>
                <p className="mt-4 rounded-xl bg-gold/15 px-4 py-3 text-sm font-semibold text-primary">
                  This is a demonstration form. No sponsorship is activated and no payment is collected through this page.
                </p>
              </form>
            )}
          </div>
        </div>
      </section>

      <DonateCta
        title="Every Sponsor Changes a Story"
        paragraph="Behind every sponsored child stands someone who chose to care. Be that person today."
        image="https://images.pexels.com/photos/8617934/pexels-photo-8617934.jpeg?auto=compress&cs=tinysrgb&h=650&w=940"
        imageAlt="Joyful school children studying together in a bright classroom"
      />
    </>
  );
}
