import { useState, type ChangeEvent, type FormEvent } from "react";
import { FileText, UploadCloud } from "lucide-react";
import SectionHeading from "@/components/SectionHeading";
import { PageHero } from "@/components/Hero";
import FormSuccess from "@/components/FormSuccess";
import { FormInput, FormSelect, FormTextarea } from "@/components/FormFields";
import { isValidPhone, isValidAge } from "@/utils/validation";
import { saveRecord } from "@/utils/storage";
import { generateDemoId } from "@/utils/generateDemoId";

type FormState = {
  studentName: string;
  guardianName: string;
  age: string;
  gender: string;
  program: string;
  phone: string;
  address: string;
  reason: string;
};

const initial: FormState = {
  studentName: "",
  guardianName: "",
  age: "",
  gender: "",
  program: "",
  phone: "",
  address: "",
  reason: "",
};

const MAX_FILE_MB = 5;
const ACCEPTED_TYPES = ["application/pdf", "image/jpeg", "image/jpg", "image/png"];

export default function Admission() {
  const [form, setForm] = useState<FormState>(initial);
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});
  const [file, setFile] = useState<File | null>(null);
  const [fileError, setFileError] = useState("");
  const [success, setSuccess] = useState<{ id: string; date: string } | null>(null);

  const set = (p: Partial<FormState>) => setForm((prev) => ({ ...prev, ...p }));

  function handleFile(e: ChangeEvent<HTMLInputElement>) {
    const f = e.target.files?.[0] ?? null;
    setFileError("");
    if (!f) {
      setFile(null);
      return;
    }
    if (!ACCEPTED_TYPES.includes(f.type)) {
      setFileError("Please select a PDF, JPG or PNG file.");
      e.target.value = "";
      setFile(null);
      return;
    }
    if (f.size > MAX_FILE_MB * 1024 * 1024) {
      setFileError(`File is too large. Maximum size is ${MAX_FILE_MB} MB.`);
      e.target.value = "";
      setFile(null);
      return;
    }
    setFile(f);
  }

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const err: Partial<Record<keyof FormState, string>> = {};
    if (!form.studentName.trim()) err.studentName = "Student name is required.";
    if (!form.guardianName.trim()) err.guardianName = "Father / guardian name is required.";
    if (!form.age.trim()) err.age = "Age is required.";
    else if (!isValidAge(form.age)) err.age = "Please enter a reasonable age.";
    if (!form.gender) err.gender = "Please select a gender option.";
    if (!form.program) err.program = "Please select a class / program.";
    if (!form.phone.trim()) err.phone = "Phone number is required.";
    else if (!isValidPhone(form.phone)) err.phone = "Please enter a valid phone number.";
    if (!form.address.trim()) err.address = "Address is required.";
    if (!form.reason.trim()) err.reason = "Please tell us the reason for support.";
    setErrors(err);
    if (Object.keys(err).length > 0 || fileError) return;

    const id = generateDemoId("bwf_admissions", "BWF-APP-DEMO");
    const saved = saveRecord("bwf_admissions", { ...form, documentName: file?.name ?? "" }, id);
    if (!saved) {
      setErrors({ studentName: "Could not save your application. Please try again." });
      return;
    }
    setSuccess({ id, date: new Date().toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" }) });
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  return (
    <>
      <PageHero
        title="Apply for Admission"
        subtitle="Submit your application to be considered for educational and welfare support programs offered by Baqitullah Welfare Foundation."
        image="https://images.pexels.com/photos/8617994/pexels-photo-8617994.jpeg?auto=compress&cs=tinysrgb&h=650&w=940"
        imageAlt="Children raising their hands eagerly in a bright classroom"
      />

      <section className="bg-white py-16 sm:py-20">
        <div className="container-site">
          <SectionHeading
            eyebrow="Application Form"
            title="Student Application"
            subtitle="Submitting this demonstration form does not guarantee admission. Applications require official review and confirmation."
          />
          <div className="mx-auto max-w-3xl rounded-3xl bg-cream p-8 shadow-lg ring-1 ring-neutral-100 sm:p-10">
            {success ? (
              <FormSuccess
                title="Application Submitted Successfully!"
                message="Thank you for applying. Your demonstration application has been recorded."
                receiptLabel="Application ID"
                receiptValue={success.id}
                details={[
                  { label: "Student Name", value: form.studentName },
                  { label: "Program", value: form.program },
                  { label: "Submission Date", value: success.date },
                ]}
                notice="This is a demo application. No official admission has been granted."
                printLabel="Print Application Summary"
              />
            ) : (
              <form onSubmit={handleSubmit} noValidate className="rounded-3xl bg-white p-8 shadow-sm ring-1 ring-neutral-100 sm:p-10">
                <div className="grid gap-5 sm:grid-cols-2">
                  <FormInput
                    label="Student Name"
                    required
                    placeholder="Student's full name"
                    value={form.studentName}
                    error={errors.studentName}
                    onChange={(e) => set({ studentName: e.target.value })}
                  />
                  <FormInput
                    label="Father / Guardian Name"
                    required
                    placeholder="Father or guardian's full name"
                    value={form.guardianName}
                    error={errors.guardianName}
                    onChange={(e) => set({ guardianName: e.target.value })}
                  />
                  <FormInput
                    label="Age"
                    required
                    inputMode="numeric"
                    placeholder="e.g. 10"
                    value={form.age}
                    error={errors.age}
                    onChange={(e) => set({ age: e.target.value.replace(/[^0-9]/g, "") })}
                  />
                  <FormSelect
                    label="Gender"
                    required
                    options={["Male", "Female", "Prefer not to say"]}
                    value={form.gender}
                    error={errors.gender}
                    onChange={(e) => set({ gender: e.target.value })}
                  />
                  <FormSelect
                    label="Class / Program"
                    required
                    options={["School", "Quran", "Skills Training"]}
                    value={form.program}
                    error={errors.program}
                    onChange={(e) => set({ program: e.target.value })}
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
                </div>
                <div className="mt-5 grid gap-5">
                  <FormTextarea
                    label="Address"
                    required
                    rows={3}
                    placeholder="Home address"
                    value={form.address}
                    error={errors.address}
                    onChange={(e) => set({ address: e.target.value })}
                  />
                  <FormTextarea
                    label="Reason for Support"
                    required
                    rows={4}
                    placeholder="Briefly describe why this support is needed…"
                    value={form.reason}
                    error={errors.reason}
                    onChange={(e) => set({ reason: e.target.value })}
                  />

                  {/* Upload Document — demo-only local selection */}
                  <div>
                    <span className="mb-2 block text-sm font-semibold text-charcoal">
                      Upload Document (Demo Selection Only) <span className="text-gold">*</span>
                    </span>
                    <label className="flex cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed border-secondary/50 bg-cream px-6 py-8 text-center transition-colors hover:bg-secondary/5">
                      <UploadCloud className="h-9 w-9 text-secondary" aria-hidden="true" />
                      <span className="mt-3 text-sm font-semibold text-primary">
                        Click to select a document
                      </span>
                      <span className="mt-1 block text-xs text-paragraph">
                        PDF, JPG or PNG — maximum {MAX_FILE_MB} MB. This is a demo-only local selection; no file is uploaded.
                      </span>
                      <input
                        type="file"
                        accept=".pdf,.jpg,.jpeg,.png"
                        className="sr-only"
                        onChange={handleFile}
                        aria-label="Select document (demo only)"
                      />
                    </label>
                    {file && (
                      <p className="mt-3 flex items-center gap-2 rounded-xl bg-secondary/10 px-4 py-3 text-sm font-semibold text-primary">
                        <FileText className="h-4 w-4 flex-shrink-0" aria-hidden="true" />
                        Selected: {file.name}
                      </p>
                    )}
                    {fileError && (
                      <p role="alert" className="mt-2 text-sm font-semibold text-primary">
                        {fileError}
                      </p>
                    )}
                  </div>
                </div>

                <button
                  type="submit"
                  className="mt-6 inline-flex w-full items-center justify-center rounded-full bg-secondary px-8 py-3.5 text-base font-bold text-white transition-colors duration-300 hover:bg-primary sm:w-auto"
                >
                  Submit Application
                </button>
                <p className="mt-4 rounded-xl bg-gold/15 px-4 py-3 text-sm font-semibold text-primary">
                  This is a demo application. No official admission has been granted and no decision is issued here.
                </p>
              </form>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
