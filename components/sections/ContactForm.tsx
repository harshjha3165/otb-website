"use client";

import { useEffect, useId, useRef, useState, type FormEvent } from "react";
import { Instagram, Mail } from "@/components/icons";
import { Button, Eyebrow } from "@/components/ui";
import { contactCopy, type Audience, type FormField } from "@/content/contact";
import { sendEnquiry } from "@/lib/form-service";
import { cn } from "@/lib/utils";
import { AudienceChooser } from "./AudienceChooser";

type DirectContactProps = {
  email: string;
  instagramHandle: string;
  instagramUrl: string;
};



type Status = "idle" | "sending" | "sent" | "failed" | "not-connected";

const cleanHandle = (value: string) =>
  value
    .trim()
    .replace(/^https?:\/\/(www\.)?instagram\.com\//i, "")
    .replace(/^@/, "")
    .replace(/\/.*$/, "");

function problemWith(field: FormField, raw: string): string | null {
  const value = raw.trim();
  if (!value) return field.required ? field.error ?? null : null;
  switch (field.type) {
    case "email":
      return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value) ? null : field.error ?? null;
    case "tel":
      return value.replace(/\D/g, "").length >= 7 ? null : field.error ?? null;
    case "handle":
      return /^[A-Za-z0-9._]{1,30}$/.test(cleanHandle(value)) ? null : field.error ?? null;
    case "website":
      return /^\S+\.\S+$/.test(value) ? null : field.error ?? null;
    default:
      return null;
  }
}

/** The Connect page form: visitors choose Brand or Creator, then fill in the
 * matching fields. Details typed in one form carry over to the other. */
export function ContactForm({
  email,
  instagramHandle,
  instagramUrl,
}: DirectContactProps) {
  // Keeps ids unique if more than one form is on a page.
  const ids = useId();
  const [audience, setAudience] = useState<Audience>("brand");
  const [values, setValues] = useState<Record<string, string>>({});
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<Status>("idle");
  const formRef = useRef<HTMLFormElement>(null);
  const thanksRef = useRef<HTMLHeadingElement>(null);

  const form = contactCopy.forms[audience];

  // /contact#creator and /contact#brand open the matching form.
  useEffect(() => {
    const fromHash = () => {
      const hash = window.location.hash.slice(1);
      if (hash === "brand" || hash === "creator") setAudience(hash);
    };
    fromHash();
    window.addEventListener("hashchange", fromHash);
    return () => window.removeEventListener("hashchange", fromHash);
  }, []);

  useEffect(() => {
    if (status === "sent") thanksRef.current?.focus();
  }, [status]);

  const choose = (next: Audience) => {
    setAudience(next);
    setErrors({});
    if (status !== "sending") setStatus("idle");
    window.history.replaceState(null, "", `#${next}`);
  };

  const update = (field: string, value: string) => {
    setValues((current) => ({ ...current, [field]: value }));
    if (errors[field]) setErrors(({ [field]: _cleared, ...rest }) => rest);
  };

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const found: Record<string, string> = {};
    for (const field of form.fields) {
      const problem = problemWith(field, values[field.name] ?? "");
      if (problem) found[field.name] = problem;
    }
    setErrors(found);
    const firstInvalid = form.fields.find((field) => found[field.name]);
    if (firstInvalid) {
      formRef.current
        ?.querySelector<HTMLElement>(`[name="${firstInvalid.name}"]`)
        ?.focus();
      return;
    }

    const honeypot = new FormData(event.currentTarget).get("botcheck");
    setStatus("sending");
    setStatus(
      await sendEnquiry({
        type: form.tab,
        subject: `${form.subject}: ${values.name?.trim()}`,
        replyTo: values.email?.trim() ?? "",
        // Every field is sent, blanks included, so the sheet's columns stay steady.
        fields: form.fields.map((field) => {
          const value = (values[field.name] ?? "").trim();
          return [field.label, field.type === "handle" && value ? `@${cleanHandle(value)}` : value];
        }),
        botcheck: Boolean(honeypot),
      })
    );
  };

  const reset = () => {
    setValues({});
    setErrors({});
    setStatus("idle");
  };

  const firstName = (values.name ?? "").trim().split(/\s+/)[0] ?? "";
  const notice =
    status === "failed"
      ? contactCopy.errors.failed(email)
      : status === "not-connected"
        ? contactCopy.errors.notConnected(email)
        : Object.keys(errors).length
          ? contactCopy.errors.summary
          : "";

  return (
    <div className="grid max-w-5xl gap-16 md:gap-20">
      <AudienceChooser audience={audience} onChoose={choose} />

      {/* The form for the chosen audience, or the thank-you once sent. */}
      <div className="min-w-0">
        {status === "sent" ? (
          <div className="animate-fade-up motion-reduce:animate-none" role="status">
            <Eyebrow>{contactCopy.successEyebrow}</Eyebrow>
            <h2
              ref={thanksRef}
              tabIndex={-1}
              className="mt-5 font-display text-display-m text-ink focus:outline-none"
            >
              {contactCopy.successTitle(firstName)}
            </h2>
            <p className="mt-6 max-w-measure text-body-l text-ash">{form.successBody}</p>
            <button
              type="button"
              onClick={reset}
              className="mt-10 border-b border-ink pb-1 text-body font-medium text-ink transition-opacity hover:opacity-60 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink"
            >
              {contactCopy.sendAnotherLabel}
            </button>
          </div>
        ) : (
          <div key={audience} className="animate-fade-up motion-reduce:animate-none">
            <h2 className="font-display text-display-m text-ink">{form.title}</h2>
            <p className="mt-5 max-w-[52ch] text-body-l text-ash">{form.intro}</p>

            <form
              ref={formRef}
              noValidate
              onSubmit={submit}
              className="mt-14 grid gap-x-10 gap-y-12 sm:grid-cols-2"
            >
              {form.fields.map((field, i) => (
                <Field
                  key={field.name}
                  idPrefix={ids}
                  field={field}
                  index={i + 1}
                  value={values[field.name] ?? ""}
                  error={errors[field.name]}
                  onChange={(value) => update(field.name, value)}
                />
              ))}

              {/* Left empty by people; bots fill it and are discarded. */}
              <input
                type="checkbox"
                name="botcheck"
                tabIndex={-1}
                autoComplete="off"
                aria-hidden="true"
                className="hidden"
              />

              <div className="flex flex-col gap-6 sm:col-span-2 sm:flex-row sm:items-center sm:justify-between">
                <Button type="submit" disabled={status === "sending"} className="self-start disabled:opacity-60">
                  {status === "sending" ? contactCopy.sendingLabel : form.submitLabel}
                </Button>
                <p aria-live="polite" className="max-w-[46ch] text-caption text-ink">
                  {notice}
                </p>
              </div>
            </form>
          </div>
        )}
      </div>

      <DirectContact email={email} instagramHandle={instagramHandle} instagramUrl={instagramUrl} />
    </div>
  );
}

function DirectContact({
  email,
  instagramHandle,
  instagramUrl,
  className,
}: DirectContactProps & { className?: string }) {
  return (
    <div className={className}>
      <Eyebrow>{contactCopy.writeLabel}</Eyebrow>
      <ul className="mt-5 flex flex-col gap-4">
        <li>
          <a
            href={`mailto:${email}`}
            className="group inline-flex items-center gap-3 text-menu-email text-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink"
          >
            <Mail className="h-[1.1em] w-[1.1em] shrink-0" />
            <span className="underline decoration-hairline decoration-1 underline-offset-[6px] transition-colors group-hover:decoration-ink">
              {email}
            </span>
          </a>
        </li>
        <li>
          <a
            href={instagramUrl}
            target="_blank"
            rel="noreferrer"
            className="group inline-flex items-center gap-3 text-menu-email text-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink"
          >
            <Instagram className="h-[1.1em] w-[1.1em] shrink-0" />
            <span className="underline decoration-hairline decoration-1 underline-offset-[6px] transition-colors group-hover:decoration-ink">
              {instagramHandle}
            </span>
            <span className="sr-only">(Instagram, opens in a new tab)</span>
          </a>
        </li>
      </ul>
    </div>
  );
}

type FieldProps = {
  idPrefix: string;
  field: FormField;
  index: number;
  value: string;
  error?: string;
  onChange: (value: string) => void;
};

/** A numbered, underlined field. The rule draws across in ink on focus. */
function Field({ idPrefix, field, index, value, error, onChange }: FieldProps) {
  const id = `${idPrefix}-${field.name}`;
  const errorId = `${id}-error`;
  const inputStyles =
    "w-full bg-transparent py-3 text-field text-ink placeholder:text-ash/60 focus:outline-none";
  const shared = {
    id,
    name: field.name,
    value,
    required: field.required,
    placeholder: field.placeholder,
    autoComplete: field.autoComplete,
    "aria-invalid": error ? true : undefined,
    "aria-describedby": error ? errorId : undefined,
    onChange: (event: { target: { value: string } }) =>
      // The @ is printed before handle fields, so don't let it double up.
      onChange(field.type === "handle" ? event.target.value.replace(/^@+/, "") : event.target.value),
  };

  return (
    <div className={cn((field.type === "message" || field.type === "website") && "sm:col-span-2")}>
      <label
        htmlFor={id}
        className="flex items-baseline justify-between gap-4 text-eyebrow font-medium uppercase text-ash"
      >
        <span>
          <span className="mr-3 tabular-nums text-ink">{String(index).padStart(2, "0")}</span>
          {field.label}
        </span>
        {!field.required && <span className="normal-case tracking-normal">Optional</span>}
      </label>

      <div
        className={cn(
          "group/field relative mt-2 flex items-baseline border-b transition-colors duration-300",
          error ? "border-ink" : "border-hairline"
        )}
      >
        {field.type === "handle" && (
          <span aria-hidden="true" className="pr-1 text-field text-ash">
            @
          </span>
        )}
        {field.type === "message" ? (
          <textarea {...shared} rows={4} className={cn(inputStyles, "resize-none")} />
        ) : (
          <input
            {...shared}
            type={field.type === "email" ? "email" : field.type === "tel" ? "tel" : "text"}
            inputMode={
              field.type === "email"
                ? "email"
                : field.type === "tel"
                  ? "tel"
                  : field.type === "website"
                    ? "url"
                    : undefined
            }
            autoCapitalize={field.type === "text" ? "words" : "none"}
            spellCheck={field.type === "text" ? undefined : false}
            className={inputStyles}
          />
        )}
        {/* Focus indicator: an ink rule that draws in from the left. */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 -bottom-px h-0.5 origin-left scale-x-0 bg-ink transition-transform duration-500 ease-expo-out group-focus-within/field:scale-x-100 motion-reduce:transition-none"
        />
      </div>

      {error && (
        <p id={errorId} className="mt-2 text-caption text-ink">
          {error}
        </p>
      )}
    </div>
  );
}
