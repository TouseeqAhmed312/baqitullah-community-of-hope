import { type InputHTMLAttributes, useId } from "react";

const inputCls =
  "w-full rounded-xl border border-neutral-300 bg-white px-4 py-3.5 text-base text-charcoal placeholder:text-neutral-400 transition-colors focus:border-secondary focus:outline-none focus:ring-2 focus:ring-secondary/30";

export function FormInput({
  label,
  error,
  ...props
}: InputHTMLAttributes<HTMLInputElement> & { label: string; error?: string | undefined }) {
  const id = useId();
  return (
    <div>
      <label htmlFor={id} className="mb-2 block text-sm font-semibold text-charcoal">
        {label}
        {props.required && <span className="text-gold"> *</span>}
      </label>
      <input id={id} aria-invalid={!!error} aria-describedby={error ? `${id}-error` : undefined} {...props} className={`${inputCls} ${props.className ?? ""}`} />
      {error && (
        <p id={`${id}-error`} role="alert" className="mt-2 text-sm font-semibold text-primary">
          {error}
        </p>
      )}
    </div>
  );
}

export function FormSelect({
  label,
  error,
  options,
  ...props
}: React.SelectHTMLAttributes<HTMLSelectElement> & { label: string; error?: string | undefined; options: string[] }) {
  const id = useId();
  return (
    <div>
      <label htmlFor={id} className="mb-2 block text-sm font-semibold text-charcoal">
        {label}
        {props.required && <span className="text-gold"> *</span>}
      </label>
      <select id={id} aria-invalid={!!error} aria-describedby={error ? `${id}-error` : undefined} {...props} className={`${inputCls} ${props.className ?? ""}`}>
        <option value="">Please select…</option>
        {options.map((o) => (
          <option key={o} value={o}>
            {o}
          </option>
        ))}
      </select>
      {error && (
        <p id={`${id}-error`} role="alert" className="mt-2 text-sm font-semibold text-primary">
          {error}
        </p>
      )}
    </div>
  );
}

export function FormTextarea({
  label,
  error,
  ...props
}: React.TextareaHTMLAttributes<HTMLTextAreaElement> & { label: string; error?: string | undefined }) {
  const id = useId();
  return (
    <div>
      <label htmlFor={id} className="mb-2 block text-sm font-semibold text-charcoal">
        {label}
        {props.required && <span className="text-gold"> *</span>}
      </label>
      <textarea id={id} aria-invalid={!!error} aria-describedby={error ? `${id}-error` : undefined} {...props} className={`${inputCls} ${props.className ?? ""}`} />
      {error && (
        <p id={`${id}-error`} role="alert" className="mt-2 text-sm font-semibold text-primary">
          {error}
        </p>
      )}
    </div>
  );
}

export function FormCheckbox({
  label,
  checked,
  onChange,
  error,
}: {
  label: string;
  checked: boolean;
  onChange: (v: boolean) => void;
  error?: string | undefined;
}) {
  const id = useId();
  return (
    <div>
      <label htmlFor={id} className="flex cursor-pointer items-start gap-3 text-sm font-medium text-charcoal">
        <input
          id={id}
          type="checkbox"
          checked={checked}
          onChange={(e) => onChange(e.target.checked)}
          aria-invalid={!!error}
          className="mt-0.5 h-5 w-5 flex-shrink-0 cursor-pointer rounded accent-[#147A5A]"
        />
        <span>{label}</span>
      </label>
      {error && (
        <p role="alert" className="mt-2 text-sm font-semibold text-primary">
          {error}
        </p>
      )}
    </div>
  );
}
