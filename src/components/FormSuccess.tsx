import { useEffect, useRef } from "react";
import { Link } from "@/lib/router-compat";
import { CheckCircle2, Printer, RotateCcw, Home } from "lucide-react";

export type SuccessInfo = { label: string; value: string }[];

export default function FormSuccess({
  title,
  message,
  receiptLabel,
  receiptValue,
  details,
  notice,
  onReset,
  resetLabel = "Start Another Submission",
  printLabel = "Print Summary",
}: {
  title: string;
  message: string;
  receiptLabel?: string;
  receiptValue?: string;
  details: SuccessInfo;
  notice: string;
  onReset?: () => void;
  resetLabel?: string;
  printLabel?: string;
}) {
  const headingRef = useRef<HTMLHeadingElement>(null);
  useEffect(() => {
    headingRef.current?.focus();
  }, []);

  const rows = receiptValue
    ? [{ label: receiptLabel ?? "Reference Number", value: receiptValue }, ...details]
    : details;

  return (
    <div className="rounded-3xl bg-white p-8 shadow-lg ring-1 ring-neutral-100 sm:p-10" role="status">
      <div className="flex flex-col items-center text-center">
        <CheckCircle2 className="h-16 w-16 text-secondary" aria-hidden="true" />
        <h3 ref={headingRef} tabIndex={-1} className="mt-4 text-2xl font-bold text-primary outline-none sm:text-3xl">
          {title}
        </h3>
        <p className="mt-3 max-w-lg leading-relaxed">{message}</p>
      </div>

      <div className="mx-auto mt-8 max-w-md rounded-2xl bg-cream p-6">
        <dl className="space-y-3">
          {rows.map((r) => (
            <div key={r.label} className="flex items-start justify-between gap-4 text-[15px]">
              <dt className="font-semibold text-primary">{r.label}</dt>
              <dd className="text-right font-medium text-charcoal">{r.value}</dd>
            </div>
          ))}
        </dl>
      </div>

      <p className="mx-auto mt-6 max-w-md rounded-xl bg-gold/15 px-5 py-4 text-center text-sm font-semibold text-primary">
        {notice}
      </p>

      <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
        {printLabel && (
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center justify-center gap-2 rounded-full bg-secondary px-7 py-3 text-base font-bold text-white transition-colors duration-300 hover:bg-primary"
          >
            <Printer className="h-5 w-5" aria-hidden="true" />
            {printLabel}
          </button>
        )}
        {onReset && (
          <button
            type="button"
            onClick={onReset}
            className="inline-flex items-center justify-center gap-2 rounded-full border-2 border-secondary bg-white px-7 py-3 text-base font-bold text-secondary transition-colors duration-300 hover:bg-secondary hover:text-white"
          >
            <RotateCcw className="h-5 w-5" aria-hidden="true" />
            {resetLabel}
          </button>
        )}
        <Link
          to="/"
          className="inline-flex items-center justify-center gap-2 rounded-full bg-primary px-7 py-3 text-base font-bold text-white transition-colors duration-300 hover:bg-secondary"
        >
          <Home className="h-5 w-5" aria-hidden="true" />
          Return to Home
        </Link>
      </div>
    </div>
  );
}
