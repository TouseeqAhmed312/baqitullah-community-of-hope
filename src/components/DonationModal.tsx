import { createContext, useContext, useEffect, useRef, useState, type ReactNode } from "react";
import { useLocation } from "@/lib/router-compat";
import { X, ArrowLeft, ArrowRight, Heart } from "lucide-react";
import FormSuccess from "@/components/FormSuccess";
import {
  initialDonation,
  validateStep,
  StepProgress,
  StepType,
  StepAmount,
  StepDetails,
  StepMethod,
  StepReview,
  type DonationData,
} from "@/components/DonationForm";
import { generateDemoId } from "@/utils/generateDemoId";
import { saveRecord } from "@/utils/storage";

type DonationModalContext = { openDonation: () => void };
const Ctx = createContext<DonationModalContext | null>(null);

export function useDonationModal() {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error("useDonationModal must be used within DonationModalProvider");
  return ctx;
}

function ErrorBar({ message }: { message: string }) {
  return (
    <p role="alert" className="mt-4 rounded-xl bg-gold/15 px-4 py-3 text-sm font-semibold text-primary">
      {message}
    </p>
  );
}

export function DonationModalProvider({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!open) return;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <Ctx.Provider value={{ openDonation: () => setOpen(true) }}>
      {children}
      {open && <DonationModal onClose={() => setOpen(false)} />}
    </Ctx.Provider>
  );
}

type Receipt = {
  receiptId: string;
  data: DonationData;
  amount: string;
  date: string;
};

function DonationModal({ onClose }: { onClose: () => void }) {
  const [step, setStep] = useState(1);
  const [data, setData] = useState<DonationData>(initialDonation);
  const [errors, setErrors] = useState<Partial<Record<string, string>>>({});
  const [receipt, setReceipt] = useState<Receipt | null>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  const set = (p: Partial<DonationData>) => setData((prev) => ({ ...prev, ...p }));

  useEffect(() => {
    panelRef.current?.focus();
  }, []);

  function goNext() {
    const e = validateStep(step, data);
    setErrors(e);
    if (Object.keys(e).length > 0) return;
    setErrors({});
    if (step < 5) setStep(step + 1);
  }

  function goBack() {
    setErrors({});
    if (step > 1) setStep(step - 1);
  }

  function confirm() {
    const e = validateStep(5, data);
    setErrors(e);
    if (Object.keys(e).length > 0) return;
    const amount = data.amount === "custom" ? data.customAmount : data.amount;
    const receiptId = generateDemoId("bwf_donations");
    const date = new Date().toLocaleDateString("en-GB", {
      day: "numeric",
      month: "long",
      year: "numeric",
    });
    const saved = saveRecord("bwf_donations", { ...data, amount }, receiptId);
    if (!saved) {
      setErrors({ confirmed: "Could not save your submission. Please try again." });
      return;
    }
    setReceipt({ receiptId, data, amount, date });
  }

  function resetAll() {
    setData(initialDonation);
    setErrors({});
    setStep(1);
    setReceipt(null);
  }

  const stepError = Object.values(errors)[0];

  return (
    <div
      className="fixed inset-0 z-[70] flex items-center justify-center bg-primary/70 p-3 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-label="Donation form"
      onClick={onClose}
    >
      <div
        ref={panelRef}
        tabIndex={-1}
        className="relative max-h-[92vh] w-full max-w-2xl overflow-y-auto rounded-3xl bg-white p-6 shadow-2xl outline-none sm:p-9"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close donation form"
          className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full bg-cream text-primary transition-colors hover:bg-secondary hover:text-white"
        >
          <X className="h-5 w-5" />
        </button>

        {receipt ? (
          <FormSuccess
            title="Thank You for Your Generosity!"
            message="Your donation submission has been recorded successfully. Your support helps create better opportunities for children and communities."
            receiptLabel="Demo Receipt Number"
            receiptValue={receipt.receiptId}
            details={[
              { label: "Donor Name", value: receipt.data.name },
              { label: "Donation Type", value: receipt.data.type },
              { label: "Amount", value: `PKR ${Number(receipt.amount).toLocaleString()}` },
              { label: "Payment Method", value: receipt.data.method },
              { label: "Submission Date", value: receipt.date },
            ]}
            notice="This is a demo submission. No real payment was processed."
            onReset={resetAll}
            resetLabel="Start Another Donation"
            printLabel="Print Demo Receipt"
          />
        ) : (
          <>
            <div className="mb-6 flex items-center gap-3 pr-12">
              <span className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-full bg-gold">
                <Heart className="h-5 w-5 fill-primary text-primary" aria-hidden="true" />
              </span>
              <div>
                <h2 className="font-heading text-xl font-bold text-primary sm:text-2xl">
                  Support Our Mission
                </h2>
                <p className="text-sm text-paragraph">Baqitullah Welfare Foundation</p>
              </div>
            </div>

            <StepProgress step={step} />

            <div className="min-h-[300px]">
              {step === 1 && <StepType d={data} set={set} />}
              {step === 2 && <StepAmount d={data} set={set} />}
              {step === 3 && <StepDetails d={data} set={set} errors={errors} />}
              {step === 4 && <StepMethod d={data} set={set} />}
              {step === 5 && <StepReview d={data} set={set} errors={errors} />}
            </div>

            {stepError && <ErrorBar message={stepError} />}

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-between">
              {step > 1 ? (
                <button
                  type="button"
                  onClick={goBack}
                  className="inline-flex items-center justify-center gap-2 rounded-full border-2 border-secondary bg-white px-7 py-3 text-base font-bold text-secondary transition-colors duration-300 hover:bg-secondary hover:text-white"
                >
                  <ArrowLeft className="h-5 w-5" aria-hidden="true" />
                  Back
                </button>
              ) : (
                <span />
              )}
              {step < 5 ? (
                <button
                  type="button"
                  onClick={goNext}
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-secondary px-8 py-3 text-base font-bold text-white transition-colors duration-300 hover:bg-primary"
                >
                  Continue
                  <ArrowRight className="h-5 w-5" aria-hidden="true" />
                </button>
              ) : (
                <button
                  type="button"
                  onClick={confirm}
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-gold px-8 py-3 text-base font-bold text-primary transition-colors duration-300 hover:bg-[#b08e1f]"
                >
                  <Heart className="h-5 w-5 fill-primary" aria-hidden="true" />
                  Confirm Donation
                </button>
              )}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
