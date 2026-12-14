import { useState, type FormEvent } from "react";
import { Search, RotateCcw, Check, Info } from "lucide-react";
import { PageHero } from "@/components/Hero";
import { FormInput } from "@/components/FormFields";
import {
  DONATION_STATUSES,
  STATUS_NOT_UPDATED,
  findDonation,
  formatDate,
  loadDonations,
  maskName,
  type Donation,
} from "@/utils/donations";
import { isValidPhone } from "@/utils/validation";

const stepText: Record<string, string> = {
  Received: "Your donation record has been received.",
  "In Process": "Your donation is being processed by the foundation.",
  Delivered: "Your donation has been delivered or utilized for its intended welfare purpose.",
};

const statusMessage: Record<string, string> = {
  Received: "Thank you! Your donation record has been received by the foundation.",
  "In Process": "Your donation is currently being processed. Thank you for your patience.",
  Delivered: "Alhamdulillah! Your donation has reached its intended welfare purpose. Thank you for your generosity.",
};

function Progress({ status }: { status: Donation["status"] }) {
  const current = status ? DONATION_STATUSES.indexOf(status) : -1;
  return (
    <ol className="mt-8 flex flex-col gap-6 sm:flex-row sm:gap-0" aria-label="Donation progress">
      {DONATION_STATUSES.map((s, i) => {
        const done = i <= current;
        const isCurrent = i === current;
        return (
          <li key={s} className="relative flex flex-1 gap-4 sm:flex-col sm:items-center sm:gap-0 sm:text-center">
            {i > 0 && (
              <span
                aria-hidden="true"
                className={`absolute hidden h-1 sm:left-[-50%] sm:right-1/2 sm:top-5 sm:block ${done ? "bg-secondary" : "bg-neutral-200"}`}
              />
            )}
            {i > 0 && (
              <span
                aria-hidden="true"
                className={`absolute -top-6 left-5 h-6 w-1 -translate-x-1/2 sm:hidden ${done ? "bg-secondary" : "bg-neutral-200"}`}
              />
            )}
            <span
              className={`relative z-10 flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full text-base font-bold ${
                done ? "bg-secondary text-white" : "bg-neutral-200 text-paragraph"
              } ${isCurrent ? "ring-4 ring-gold/60" : ""}`}
              aria-current={isCurrent ? "step" : undefined}
            >
              {done ? <Check className="h-5 w-5" aria-hidden="true" /> : i + 1}
            </span>
            <div className="sm:mt-3 sm:px-2">
              <p className={`text-base font-bold ${done ? "text-primary" : "text-paragraph"}`}>
                {s}
                {isCurrent && <span className="ml-2 rounded-full bg-gold/20 px-2 py-0.5 text-xs font-bold text-primary">Current</span>}
              </p>
              <p className="mt-1 text-sm leading-relaxed">{stepText[s]}</p>
            </div>
          </li>
        );
      })}
    </ol>
  );
}

export default function TrackDonation() {
  const [receipt, setReceipt] = useState("");
  const [phone, setPhone] = useState("");
  const [error, setError] = useState("");
  const [result, setResult] = useState<Donation | null | "none">(null);
  const [byPhoneOnly, setByPhoneOnly] = useState(false);

  function onSubmit(e: FormEvent) {
    e.preventDefault();
    if (!receipt.trim() && !phone.trim()) {
      setError("Please enter your Receipt ID or Phone Number.");
      return;
    }
    if (phone.trim() && !isValidPhone(phone)) {
      setError("Please enter a valid phone number.");
      return;
    }
    setError("");
    setByPhoneOnly(!receipt.trim());
    setResult(findDonation(loadDonations(), receipt, phone) ?? "none");
  }

  function reset() {
    setReceipt("");
    setPhone("");
    setResult(null);
    setError("");
  }

  return (
    <>
      <PageHero
        title="Track Your Donation"
        subtitle="Your contribution makes a difference. Enter your receipt ID or registered phone number to check the status of your donation."
        image="https://images.pexels.com/photos/8618066/pexels-photo-8618066.jpeg?auto=compress&cs=tinysrgb&h=650&w=940"
        imageAlt="Children smiling together in a classroom"
      />

      <section className="bg-white py-16 sm:py-20">
        <div className="container-site">
          <div className="mx-auto max-w-3xl rounded-3xl bg-cream p-6 shadow-lg ring-1 ring-neutral-100 sm:p-10">
            {result === null && (
              <form onSubmit={onSubmit} noValidate className="rounded-3xl bg-white p-6 shadow-sm ring-1 ring-neutral-100 sm:p-10">
                <h2 className="text-2xl font-bold text-primary sm:text-3xl">Find Your Donation</h2>
                <p className="mt-2">Enter <strong>either</strong> your Receipt ID <strong>or</strong> your phone number. You don't need both.</p>
                <div className="mt-6 grid gap-5 sm:grid-cols-2">
                  <FormInput
                    label="Receipt ID"
                    placeholder="e.g. BWF-DEMO-1234"
                    autoCapitalize="characters"
                    value={receipt}
                    onChange={(e) => setReceipt(e.target.value)}
                  />
                  <FormInput
                    label="Phone Number"
                    type="tel"
                    inputMode="tel"
                    placeholder="e.g. 0300 0000000"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                  />
                </div>
                {error && (
                  <p role="alert" className="mt-4 rounded-xl bg-gold/15 px-4 py-3 text-sm font-semibold text-primary">
                    {error}
                  </p>
                )}
                <button
                  type="submit"
                  className="mt-6 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-secondary px-8 py-3.5 text-lg font-bold text-white transition-colors duration-300 hover:bg-primary"
                >
                  <Search className="h-5 w-5" aria-hidden="true" />
                  Track Donation
                </button>
              </form>
            )}

            {result === "none" && (
              <div className="rounded-3xl bg-white p-8 text-center shadow-sm ring-1 ring-neutral-100 sm:p-10" role="status">
                <Info className="mx-auto h-14 w-14 text-secondary" aria-hidden="true" />
                <p className="mt-4 text-lg font-semibold text-primary">
                  No donation record found. Please check your Receipt ID or Phone Number and try again.
                </p>
                <TryAgain onClick={reset} />
              </div>
            )}

            {result && result !== "none" && (
              <div className="rounded-3xl bg-white p-6 shadow-sm ring-1 ring-neutral-100 sm:p-10" role="status">
                <h2 className="text-2xl font-bold text-primary sm:text-3xl">Donation Status</h2>
                {result.demo && (
                  <p className="mt-3 inline-block rounded-full bg-gold/20 px-3 py-1 text-xs font-bold text-primary">
                    Sample demo record — not a real donation
                  </p>
                )}
                <dl className="mt-6 space-y-3 rounded-2xl bg-cream p-5">
                  {[
                    ["Receipt ID", result.id],
                    ["Donor Name", byPhoneOnly ? maskName(result.name) || "—" : result.name || "—"],
                    ["Donation Amount", `PKR ${result.amount.toLocaleString()}`],
                    ["Donation Type", result.type || "—"],
                    ["Donation Date", formatDate(result.createdAt)],
                    ["Current Status", result.status ?? STATUS_NOT_UPDATED],
                  ].map(([k, v]) => (
                    <div key={k} className="flex items-start justify-between gap-4 text-[15px]">
                      <dt className="font-semibold text-primary">{k}</dt>
                      <dd className="text-right font-medium text-charcoal">{v}</dd>
                    </div>
                  ))}
                </dl>

                <Progress status={result.status} />

                <p className="mt-8 rounded-xl bg-gold/15 px-5 py-4 text-center text-[15px] font-semibold text-primary">
                  {result.status
                    ? statusMessage[result.status]
                    : "The status of this donation has not been updated yet. Please check again later."}
                </p>
                <TryAgain onClick={reset} label="Track Another Donation" />
              </div>
            )}

            <p className="mt-6 text-center text-sm">
              For assistance, please contact Baqitullah Welfare Foundation.
            </p>
            <p className="mt-2 text-center text-xs">
              Demo: records are saved in this browser only, so a donation made on another device will not appear here.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}

function TryAgain({ onClick, label = "Try Again" }: { onClick: () => void; label?: string }) {
  return (
    <div className="mt-6 flex justify-center">
      <button
        type="button"
        onClick={onClick}
        className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border-2 border-secondary bg-white px-7 py-3 text-base font-bold text-secondary transition-colors duration-300 hover:bg-secondary hover:text-white"
      >
        <RotateCcw className="h-5 w-5" aria-hidden="true" />
        {label}
      </button>
    </div>
  );
}
