"use client";

import { useEffect, useId, useRef, useState, type FormEvent } from "react";
import { Button, Eyebrow } from "@/components/ui";
import { contactCopy, type Audience, type FormField } from "@/content/contact";
import { formService } from "@/lib/form-service";
import { cn } from "@/lib/utils";
import { AudienceChooser, type ChooserStyle } from "./AudienceChooser";

type DirectContactProps = {
  email: string;
  instagramHandle: string;
  instagramUrl: string;
};

type ContactFormProps = DirectContactProps & {
  /** How visitors pick Brand or Creator. */
  chooser?: ChooserStyle;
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
  chooser = "words",
}: ContactFormProps) {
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

    if (!formService.accessKey) {
      setStatus("not-connected");
      return;
    }

    const honeypot = new FormData(event.currentTarget).get("botcheck");
    const details = Object.fromEntries(
      form.fields
        .map((field) => {
          const value = (values[field.name] ?? "").trim();
          return [field.label, field.type === "handle" ? `@${cleanHandle(value)}` : value];
        })
        .filter(([, value]) => value && value !== "@")
    );

    setStatus("sending");
    try {
      const response = await fetch(formService.endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          access_key: formService.accessKey,
          subject: `${form.subject}: ${values.name?.trim()}`,
          from_name: "Out of the Box website",
          replyto: values.email?.trim(),
          botcheck: honeypot ? true : "",
          "I am a": form.tab,
          ...details,
        }),
      });
      const result: { success?: boolean } = await response.json();
      setStatus(response.ok && result.success ? "sent" : "failed");
    } catch {
      setStatus("failed");
    }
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

  const side = chooser === "words";
  const contact = { email, instagramHandle, instagramUrl };

  return (
    <div
      className={cn(
        "grid gap-16",
        side ? "lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-24" : "max-w-5xl md:gap-20"
      )}
    >
      {/* Chooser, with the direct contact beside it on large screens. */}
      <div className={cn("flex flex-col gap-16", side && "lg:sticky lg:top-28 lg:self-start")}>
        <AudienceChooser style={chooser} audience={audience} onChoose={choose} />
        {side && <DirectContact {...contact} className="hidden lg:block" />}
      </div>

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
            {/* The headline chooser already shows the title. */}
            <h2
              className={cn(
                "font-display text-display-m text-ink",
                (chooser === "headlines" || chooser === "sentence") && "sr-only"
              )}
            >
              {form.title}
            </h2>
            <p
              className={cn(
                "max-w-[52ch] text-body-l text-ash",
                chooser !== "headlines" && chooser !== "sentence" && "mt-5"
              )}
            >
              {form.intro}
            </p>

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

      <DirectContact {...contact} className={cn(side && "lg:hidden")} />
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
      <a
        href={`mailto:${email}`}
        className="mt-4 block w-fit text-menu-email text-ink underline decoration-hairline decoration-1 underline-offset-[6px] transition-colors hover:decoration-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink"
      >
        {email}
      </a>
      <a
        href={instagramUrl}
        target="_blank"
        rel="noreferrer"
        className="mt-3 block w-fit text-body text-ash transition-colors hover:text-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink"
      >
        {instagramHandle}
      </a>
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
