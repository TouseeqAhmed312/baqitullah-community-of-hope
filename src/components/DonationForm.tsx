import { Landmark, Smartphone, Wallet, Store } from "lucide-react";
import { FormInput } from "@/components/FormFields";
import { isValidEmail, isValidPhone, isValidPositiveNumber } from "@/utils/validation";

export type DonationData = {
  type: string;
  amount: string;
  customAmount: string;
  name: string;
  phone: string;
  email: string;
  city: string;
  method: string;
  confirmed: boolean;
};

export const initialDonation: DonationData = {
  type: "",
  amount: "",
  customAmount: "",
  phone: "",
  name: "",
  email: "",
  city: "",
  method: "",
  confirmed: false,
};

const donationTypes = [
  "One-Time Donation",
  "Monthly Donation",
  "Zakat",
  "Sadqah",
  "Orphan Sponsorship",
  "Education Support",
  "Healthcare Support",
];

const predefinedAmounts = ["500", "1000", "5000", "10000", "25000"];

const methods = [
  { name: "Bank Transfer", icon: Landmark },
  { name: "JazzCash", icon: Smartphone },
  { name: "Easypaisa", icon: Wallet },
  { name: "Cash / Visit Office", icon: Store },
];

function Label({ children, current }: { children: React.ReactNode; current: boolean }) {
  return (
    <span className={`text-sm font-semibold ${current ? "text-primary" : "text-paragraph"}`}>{children}</span>
  );
}

export function StepProgress({ step }: { step: number }) {
  return (
    <div className="mb-8">
      <div className="flex items-center justify-between">
        {["Type", "Amount", "Details", "Method", "Review"].map((s, i) => {
          const n = i + 1;
          const done = n < step;
          const current = n === step;
          return (
            <div key={s} className="flex flex-1 flex-col items-center">
              <div className="flex w-full items-center">
                <span className={`h-1 flex-1 rounded-full ${n === 1 ? "bg-transparent" : done || current ? "bg-gold" : "bg-neutral-200"}`} />
                <span
                  className={`mx-1 flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-full text-sm font-bold ${
                    done
                      ? "bg-secondary text-white"
                      : current
                        ? "bg-gold text-primary ring-4 ring-gold/25"
                        : "bg-neutral-200 text-paragraph"
                  }`}
                  aria-current={current ? "step" : undefined}
                >
                  {done ? "✓" : n}
                </span>
                <span className={`h-1 flex-1 rounded-full ${n === 5 ? "bg-transparent" : done ? "bg-gold" : "bg-neutral-200"}`} />
              </div>
              <Label current={current}>{s}</Label>
            </div>
          );
        })}
      </div>
      <p className="mt-4 text-center text-sm font-semibold text-secondary">Step {step} of 5</p>
    </div>
  );
}

type Errors = Partial<Record<keyof DonationData, string>>;

export function validateStep(step: number, d: DonationData): Errors {
  const e: Errors = {};
  if (step === 1 && !d.type) e.type = "Please choose a donation type.";
  if (step === 2) {
    if (!d.amount) e.amount = "Please select or enter an amount.";
    else if (d.amount === "custom" && !isValidPositiveNumber(d.customAmount))
      e.customAmount = "Please enter a valid positive amount in PKR.";
  }
  if (step === 3) {
    if (!d.name.trim()) e.name = "Full name is required.";
    if (!d.phone.trim()) e.phone = "Phone number is required.";
    else if (!isValidPhone(d.phone)) e.phone = "Please enter a valid phone number.";
    if (d.email.trim() && !isValidEmail(d.email)) e.email = "Please enter a valid email address.";
    if (!d.city.trim()) e.city = "City is required.";
  }
  if (step === 4 && !d.method) e.method = "Please choose a payment method.";
  if (step === 5 && !d.confirmed) e.confirmed = "Please confirm your information before submitting.";
  return e;
}

export function StepType({ d, set }: { d: DonationData; set: (p: Partial<DonationData>) => void }) {
  return (
    <div>
      <h3 className="text-xl font-bold text-primary">Choose Your Donation Type</h3>
      <p className="mt-2 text-sm">Select the type of contribution you would like to make.</p>
      <fieldset className="mt-5 grid gap-3 sm:grid-cols-2" aria-label="Donation type">
        {donationTypes.map((t) => (
          <label
            key={t}
            className={`flex cursor-pointer items-center gap-3 rounded-2xl border-2 p-4 transition-colors ${
              d.type === t ? "border-secondary bg-secondary/5" : "border-neutral-200 bg-white hover:border-secondary/50"
            }`}
          >
            <input
              type="radio"
              name="donation-type"
              value={t}
              checked={d.type === t}
              onChange={() => set({ type: t })}
              className="h-5 w-5 flex-shrink-0 accent-[#147A5A]"
            />
            <span className="text-[15px] font-semibold text-charcoal">{t}</span>
          </label>
        ))}
      </fieldset>
      {d.type && (
        <p className="mt-4 rounded-xl bg-cream px-4 py-3 text-sm font-semibold text-primary">
          Selected: {d.type}
        </p>
      )}
    </div>
  );
}

export function StepAmount({ d, set }: { d: DonationData; set: (p: Partial<DonationData>) => void }) {
  return (
    <div>
      <h3 className="text-xl font-bold text-primary">Select Your Donation Amount</h3>
      <p className="mt-2 text-sm">All amounts are in Pakistani Rupees (PKR).</p>
      <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3">
        {predefinedAmounts.map((a) => {
          const selected = d.amount === a;
          return (
            <button
              key={a}
              type="button"
              onClick={() => set({ amount: a, customAmount: "" })}
              aria-pressed={selected}
              className={`rounded-2xl border-2 px-4 py-5 text-center transition-colors ${
                selected
                  ? "border-secondary bg-secondary text-white"
                  : "border-neutral-200 bg-white hover:border-secondary/50"
              }`}
            >
              <span className={`block text-xs font-semibold ${selected ? "text-white/80" : "text-paragraph"}`}>PKR</span>
              <span className="mt-1 block text-xl font-bold">{Number(a).toLocaleString()}</span>
            </button>
          );
        })}
      </div>
      <div className="mt-5">
        <FormInput
          label="Custom Amount (PKR)"
          inputMode="numeric"
          placeholder="e.g. 2500"
          value={d.customAmount}
          onChange={(e) => {
            const v = e.target.value.replace(/[^0-9]/g, "");
            set({ customAmount: v, amount: v ? "custom" : "" });
          }}
        />
      </div>
      {(() => {
        const amt = d.amount === "custom" ? d.customAmount : d.amount;
        return amt ? (
          <p className="mt-4 rounded-xl bg-cream px-4 py-3 text-sm font-semibold text-primary">
            Selected amount: PKR {Number(amt).toLocaleString()}
          </p>
        ) : null;
      })()}
    </div>
  );
}

export function StepDetails({ d, set, errors }: { d: DonationData; set: (p: Partial<DonationData>) => void; errors: Errors }) {
  return (
    <div>
      <h3 className="text-xl font-bold text-primary">Your Information</h3>
      <div className="mt-5 grid gap-4 sm:grid-cols-2">
        <FormInput label="Full Name" required placeholder="Your full name" value={d.name} error={errors.name} onChange={(e) => set({ name: e.target.value })} />
        <FormInput label="Phone Number" required type="tel" inputMode="tel" placeholder="e.g. 0300 0000000" value={d.phone} error={errors.phone} onChange={(e) => set({ phone: e.target.value })} />
        <FormInput label="Email Address (Optional)" type="email" placeholder="you@example.com" value={d.email} error={errors.email} onChange={(e) => set({ email: e.target.value })} />
        <FormInput label="City" required placeholder="Your city" value={d.city} error={errors.city} onChange={(e) => set({ city: e.target.value })} />
      </div>
    </div>
  );
}

export function StepMethod({ d, set }: { d: DonationData; set: (p: Partial<DonationData>) => void }) {
  return (
    <div>
      <h3 className="text-xl font-bold text-primary">Choose Payment Method</h3>
      <div className="mt-5 grid gap-3 sm:grid-cols-2">
        {methods.map((m) => (
          <label
            key={m.name}
            className={`flex cursor-pointer items-center gap-3 rounded-2xl border-2 p-4 transition-colors ${
              d.method === m.name ? "border-secondary bg-secondary/5" : "border-neutral-200 bg-white hover:border-secondary/50"
            }`}
          >
            <input
              type="radio"
              name="payment-method"
              value={m.name}
              checked={d.method === m.name}
              onChange={() => set({ method: m.name })}
              className="h-5 w-5 flex-shrink-0 accent-[#147A5A]"
            />
            <m.icon className="h-5 w-5 flex-shrink-0 text-secondary" aria-hidden="true" />
            <span className="text-[15px] font-semibold text-charcoal">{m.name}</span>
          </label>
        ))}
      </div>
      {d.method && d.method !== "Cash / Visit Office" && (
        <p className="mt-4 rounded-xl bg-cream px-4 py-3 text-sm text-paragraph">
          Official account details will be published here once confirmed.
        </p>
      )}
      {d.method === "Cash / Visit Office" && (
        <p className="mt-4 rounded-xl bg-cream px-4 py-3 text-sm text-paragraph">
          Please contact the foundation for official donation arrangements.
        </p>
      )}
      <p className="mt-4 rounded-xl bg-gold/15 px-4 py-3 text-sm font-semibold text-primary">
        This website currently supports demonstration submissions only. No actual payment can be made through this form.
      </p>
    </div>
  );
}

export function StepReview({
  d,
  set,
  errors,
}: {
  d: DonationData;
  set: (p: Partial<DonationData>) => void;
  errors: Errors;
}) {
  const amount = d.amount === "custom" ? d.customAmount : d.amount;
  const rows: [string, string][] = [
    ["Donation Type", d.type],
    ["Donation Amount", `PKR ${Number(amount).toLocaleString()}`],
    ["Currency", "PKR"],
    ["Donor Name", d.name],
    ["Phone Number", d.phone],
    ["Email", d.email || "—"],
    ["City", d.city],
    ["Payment Method", d.method],
  ];
  return (
    <div>
      <h3 className="text-xl font-bold text-primary">Review Your Donation</h3>
      <dl className="mt-5 space-y-2.5 rounded-2xl bg-cream p-5">
        {rows.map(([k, v]) => (
          <div key={k} className="flex items-start justify-between gap-4 text-[15px]">
            <dt className="font-semibold text-primary">{k}</dt>
            <dd className="text-right font-medium text-charcoal">{v}</dd>
          </div>
        ))}
      </dl>
      <label className="mt-5 flex cursor-pointer items-start gap-3 text-sm font-medium text-charcoal">
        <input
          type="checkbox"
          checked={d.confirmed}
          onChange={(e) => set({ confirmed: e.target.checked })}
          className="mt-0.5 h-5 w-5 flex-shrink-0 cursor-pointer rounded accent-[#147A5A]"
        />
        <span>I confirm that the information provided above is correct.</span>
      </label>
      {errors.confirmed && (
        <p role="alert" className="mt-2 text-sm font-semibold text-primary">
          {errors.confirmed}
        </p>
      )}
    </div>
  );
}
