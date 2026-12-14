import { useState, type FormEvent } from "react";
import { HandHeart, CheckSquare } from "lucide-react";
import SectionHeading from "@/components/SectionHeading";
import { PageHero } from "@/components/Hero";
import FormSuccess from "@/components/FormSuccess";
import { FormInput, FormSelect, FormTextarea } from "@/components/FormFields";
import { isValidPhone } from "@/utils/validation";
import { saveRecord } from "@/utils/storage";
import { generateDemoId } from "@/utils/generateDemoId";

type FormState = {
  name: string;
  phone: string;
  city: string;
  skills: string[];
  availability: string;
  motivation: string;
};

const initial: FormState = { name: "", phone: "", city: "", skills: [], availability: "", motivation: "" };

const skillOptions = ["Teaching", "Medical", "Fundraising", "Events", "Social Media"];
const availabilityOptions = ["Weekdays", "Weekends", "Flexible", "Full Time", "Part Time"];

export default function Volunteer() {
  const [form, setForm] = useState<FormState>(initial);
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});
  const [success, setSuccess] = useState<{ id: string; date: string } | null>(null);

  const set = (p: Partial<FormState>) => setForm((prev) => ({ ...prev, ...p }));

  function toggleSkill(skill: string) {
    setForm((prev) => ({
      ...prev,
      skills: prev.skills.includes(skill)
        ? prev.skills.filter((s) => s !== skill)
        : [...prev.skills, skill],
    }));
  }

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const err: Partial<Record<keyof FormState, string>> = {};
    if (!form.name.trim()) err.name = "Full name is required.";
    if (!form.phone.trim()) err.phone = "Phone number is required.";
    else if (!isValidPhone(form.phone)) err.phone = "Please enter a valid phone number.";
    if (!form.city.trim()) err.city = "City is required.";
    if (!form.motivation.trim()) err.motivation = "Please tell us why you want to join us.";
    setErrors(err);
    if (Object.keys(err).length > 0) return;

    const id = generateDemoId("bwf_volunteers", "BWF-VOL-DEMO");
    const saved = saveRecord("bwf_volunteers", { ...form }, id);
    if (!saved) {
      setErrors({ name: "Could not save your registration. Please try again." });
      return;
    }
    setSuccess({ id, date: new Date().toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" }) });
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  return (
    <>
      <PageHero
        title="Become a Volunteer"
        subtitle="Your time, skills and dedication can make a meaningful difference. Join us in supporting children, education, healthcare and community welfare."
        image="https://images.pexels.com/photos/6647175/pexels-photo-6647175.jpeg?auto=compress&cs=tinysrgb&h=650&w=940"
        imageAlt="Group of smiling volunteers standing together outdoors"
      />

      <section className="bg-white py-16 sm:py-20">
        <div className="container-site">
          <SectionHeading
            eyebrow="Give Your Time"
            title="Volunteer Registration"
            subtitle="Tell us how you would like to help and our team will reach out when opportunities match your skills."
          />
          <div className="mx-auto max-w-3xl rounded-3xl bg-cream p-8 shadow-lg ring-1 ring-neutral-100 sm:p-10">
            {success ? (
              <FormSuccess
                title="Thank You for Your Interest!"
                message="Your volunteer application has been received. Our team will contact you when opportunities are available."
                receiptLabel="Application ID (Demo)"
                receiptValue={success.id}
                details={[
                  { label: "Full Name", value: form.name },
                  { label: "City", value: form.city },
                  ...(form.skills.length ? [{ label: "Skills", value: form.skills.join(", ") }] : []),
                  ...(form.availability ? [{ label: "Availability", value: form.availability }] : []),
                  { label: "Submission Date", value: success.date },
                ]}
                notice="This is a demo registration. It does not confirm that you have officially joined the foundation."
                onReset={() => {
                  setForm(initial);
                  setSuccess(null);
                }}
                resetLabel="Register Another Volunteer"
                printLabel="Print Registration Summary"
              />
            ) : (
              <form onSubmit={handleSubmit} noValidate className="rounded-3xl bg-white p-8 shadow-sm ring-1 ring-neutral-100 sm:p-10">
                <div className="grid gap-5 sm:grid-cols-2">
                  <FormInput
                    label="Full Name"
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
                    label="City"
                    required
                    placeholder="Your city"
                    value={form.city}
                    error={errors.city}
                    onChange={(e) => set({ city: e.target.value })}
                  />
                  <FormSelect
                    label="Availability (Optional)"
                    options={availabilityOptions}
                    value={form.availability}
                    error={errors.availability}
                    onChange={(e) => set({ availability: e.target.value })}
                  />
                </div>

                <div className="mt-5">
                  <FormTextarea
                    label="Why do you want to join us?"
                    required
                    rows={5}
                    placeholder="Tell us a little about yourself and how you would like to help"
                    value={form.motivation}
                    error={errors.motivation}
                    onChange={(e) => set({ motivation: e.target.value })}
                  />
                </div>

                <fieldset className="mt-6">
                  <legend className="mb-3 block text-sm font-semibold text-charcoal">
                    Skills <span className="ml-2 font-normal text-paragraph">(optional — select all that apply)</span>
                  </legend>
                  <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                    {skillOptions.map((s) => {
                      const selected = form.skills.includes(s);
                      return (
                        <label
                          key={s}
                          className={`flex cursor-pointer items-center gap-2.5 rounded-xl border-2 p-3.5 transition-colors ${
                            selected ? "border-secondary bg-secondary/5" : "border-neutral-200 bg-white hover:border-secondary/50"
                          }`}
                        >
                          <input
                            type="checkbox"
                            checked={selected}
                            onChange={() => toggleSkill(s)}
                            className="h-5 w-5 flex-shrink-0 cursor-pointer accent-[#147A5A]"
                          />
                          <span className="text-sm font-semibold text-charcoal">{s}</span>
                        </label>
                      );
                    })}
                  </div>
                  {errors.skills && (
                    <p role="alert" className="mt-2 text-sm font-semibold text-primary">
                      {errors.skills}
                    </p>
                  )}
                </fieldset>

                <button
                  type="submit"
                  className="mt-6 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-secondary px-8 py-3.5 text-base font-bold text-white transition-colors duration-300 hover:bg-primary sm:w-auto"
                >
                  <HandHeart className="h-5 w-5" aria-hidden="true" />
                  Submit Volunteer Application
                </button>
                <p className="mt-4 flex items-start gap-2 rounded-xl bg-gold/15 px-4 py-3 text-sm font-semibold text-primary">
                  <CheckSquare className="mt-0.5 h-4 w-4 flex-shrink-0" aria-hidden="true" />
                  This is a demo registration and does not constitute official volunteer appointment.
                </p>
              </form>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
