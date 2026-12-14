import { useState, type FormEvent } from "react";
import { CheckCircle2 } from "lucide-react";
import { isValidEmail, isValidPhone } from "@/utils/validation";
import { saveRecord, type StorageKey } from "@/utils/storage";
import { generateDemoId } from "@/utils/generateDemoId";

type Fields = Record<string, string>;

type FieldDef = {
  name: string;
  label: string;
  type?: "text" | "email" | "tel" | "textarea" | "select";
  required?: boolean;
  placeholder?: string;
  options?: string[];
  rows?: number;
};

const inputCls =
  "w-full rounded-xl border border-neutral-300 bg-white px-4 py-3.5 text-base text-charcoal placeholder:text-neutral-400 focus:border-secondary focus:outline-none focus:ring-2 focus:ring-secondary/30 transition-colors";

function Field({ def, value, onChange, error }: { def: FieldDef; value: string; onChange: (v: string) => void; error?: string | undefined }) {
  const id = `field-${def.name}`;
  return (
    <div>
      <label htmlFor={id} className="mb-2 block text-sm font-semibold text-charcoal">
        {def.label}
        {def.required && <span className="text-gold"> *</span>}
      </label>
      {def.type === "textarea" ? (
        <textarea
          id={id}
          name={def.name}
          rows={def.rows ?? 5}
          placeholder={def.placeholder}
          value={value}
          aria-invalid={!!error}
          onChange={(e) => onChange(e.target.value)}
          className={inputCls}
        />
      ) : def.type === "select" ? (
        <select
          id={id}
          name={def.name}
          value={value}
          aria-invalid={!!error}
          onChange={(e) => onChange(e.target.value)}
          className={inputCls}
        >
          <option value="">Please select…</option>
          {def.options?.map((o) => (
            <option key={o} value={o}>
              {o}
            </option>
          ))}
        </select>
      ) : (
        <input
          id={id}
          name={def.name}
          type={def.type ?? "text"}
          placeholder={def.placeholder}
          aria-invalid={!!error}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className={inputCls}
        />
      )}
      {error && (
        <p id={`${id}-error`} role="alert" className="mt-2 text-sm font-semibold text-primary">
          {error}
        </p>
      )}
    </div>
  );
}

export default function FormBlock({
  fields,
  submitLabel,
  successTitle,
  successMessage,
  formName,
  storageKey,
}: {
  fields: FieldDef[];
  submitLabel: string;
  successTitle: string;
  successMessage: string;
  formName: string;
  storageKey: StorageKey;
}) {
  const [values, setValues] = useState<Fields>({});
  const [submitted, setSubmitted] = useState(false);
  const [fieldErrors, setFieldErrors] = useState<Fields>({});

  const emailField = fields.find((f) => f.type === "email");
  const phoneField = fields.find((f) => f.type === "tel");

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const errs: Fields = {};
    for (const f of fields) {
      const v = (values[f.name] ?? "").trim();
      if (f.required && !v) errs[f.name] = `${f.label.replace(/ \(Optional\)$/, "")} is required.`;
    }
    if (emailField) {
      const v = (values[emailField.name] ?? "").trim();
      if (v && !isValidEmail(v)) errs[emailField.name] = "Please enter a valid email address.";
      if (emailField.required && !v) errs[emailField.name] = "Email address is required.";
    }
    if (phoneField) {
      const v = (values[phoneField.name] ?? "").trim();
      if (v && !isValidPhone(v)) errs[phoneField.name] = "Please enter a valid phone number.";
    }
    setFieldErrors(errs);
    if (Object.keys(errs).length > 0) return;

    const id = generateDemoId(storageKey, "BWF-MSG-DEMO");
    const saved = saveRecord(storageKey, { ...values }, id);
    if (!saved) {
      setFieldErrors({ __form: "Could not save your submission. Please try again." });
      return;
    }
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <div className="flex flex-col items-center rounded-2xl border border-secondary/30 bg-secondary/5 p-10 text-center" role="status">
        <CheckCircle2 className="h-14 w-14 text-secondary" aria-hidden="true" />
        <h3 tabIndex={-1} className="mt-4 text-2xl font-bold text-primary outline-none">
          {successTitle}
        </h3>
        <p className="mt-3 max-w-md leading-relaxed text-paragraph">{successMessage}</p>
        <button
          type="button"
          onClick={() => {
            setValues({});
            setSubmitted(false);
          }}
          className="mt-6 rounded-full border-2 border-secondary px-6 py-2.5 text-sm font-bold text-secondary transition-colors hover:bg-secondary hover:text-white"
        >
          Send another message
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} aria-label={formName} noValidate>
      <div className="grid gap-5 sm:grid-cols-2">
        {fields.map((f) => (
          <div key={f.name} className={f.type === "textarea" ? "sm:col-span-2" : ""}>
            <Field
              def={f}
              value={values[f.name] ?? ""}
              error={fieldErrors[f.name]}
              onChange={(v) => setValues((prev) => ({ ...prev, [f.name]: v }))}
            />
          </div>
        ))}
      </div>
      {fieldErrors["__form"] && (
        <p className="mt-4 rounded-xl bg-gold/15 px-4 py-3 text-sm font-semibold text-primary" role="alert">
          {fieldErrors["__form"]}
        </p>
      )}
      <button
        type="submit"
        className="mt-6 inline-flex w-full items-center justify-center rounded-full bg-secondary px-8 py-3.5 text-base font-bold text-white transition-colors duration-300 hover:bg-primary sm:w-auto"
      >
        {submitLabel}
      </button>
    </form>
  );
}
