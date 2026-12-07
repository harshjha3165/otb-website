"use client";

import { useEffect, useRef, useState, type FormEvent, type KeyboardEvent } from "react";
import { ArrowRight } from "@/components/icons";
import { Button, Eyebrow } from "@/components/ui";
import { contactCopy, type Audience, type FormField } from "@/content/contact";
import { formService } from "@/lib/form-service";
import { cn } from "@/lib/utils";

type ContactFormProps = {
  email: string;
  instagramHandle: string;
  instagramUrl: string;
};

type Status = "idle" | "sending" | "sent" | "failed" | "not-connected";

const audiences: Audience[] = ["brand", "creator"];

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
export function ContactForm({ email, instagramHandle, instagramUrl }: ContactFormProps) {
  const [audience, setAudience] = useState<Audience>("brand");
  const [values, setValues] = useState<Record<string, string>>({});
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<Status>("idle");
  const formRef = useRef<HTMLFormElement>(null);
  const thanksRef = useRef<HTMLHeadingElement>(null);
  const tabRefs = useRef<Record<Audience, HTMLButtonElement | null>>({ brand: null, creator: null });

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

  const onTabKey = (event: KeyboardEvent<HTMLButtonElement>) => {
    if (!["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown"].includes(event.key)) return;
    event.preventDefault();
    const next = audience === "brand" ? "creator" : "brand";
    choose(next);
    tabRefs.current[next]?.focus();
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

  return (
    <div className="grid gap-16 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-24">
      {/* Chooser and direct contact. */}
      <div className="flex flex-col gap-16 lg:sticky lg:top-28 lg:self-start">
        <div>
          <Eyebrow>{contactCopy.chooserLabel}</Eyebrow>
          <div
            role="tablist"
            aria-label={contactCopy.chooserLabel}
            className="mt-6 flex flex-row flex-wrap gap-x-8 gap-y-2 lg:flex-col"
          >
            {audiences.map((option) => {
              const selected = option === audience;
              return (
                <button
                  key={option}
                  ref={(node) => {
                    tabRefs.current[option] = node;
                  }}
                  id={`tab-${option}`}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  aria-controls="contact-panel"
                  tabIndex={selected ? 0 : -1}
                  onClick={() => choose(option)}
                  onKeyDown={onTabKey}
                  className={cn(
                    "group flex items-center gap-4 text-left font-sans text-display-l font-semibold tracking-[-0.03em] transition-colors duration-500 ease-expo-out focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink",
                    selected
                      ? "text-ink"
                      : "text-transparent [-webkit-text-stroke:1px_theme(colors.ink)] hover:text-ink/10"
                  )}
                >
                  {contactCopy.forms[option].tab}
                  <ArrowRight
                    className={cn(
                      "hidden h-[0.6em] w-[0.6em] shrink-0 stroke-[1.5] transition duration-500 ease-expo-out lg:block",
                      selected ? "translate-x-0 opacity-100" : "-translate-x-4 opacity-0"
                    )}
                  />
                </button>
              );
            })}
          </div>
        </div>

        <DirectContact email={email} instagramHandle={instagramHandle} instagramUrl={instagramUrl} className="hidden lg:block" />
      </div>

      {/* The form for the chosen audience, or the thank-you once sent. */}
      <div
        id="contact-panel"
        role="tabpanel"
        aria-labelledby={`tab-${audience}`}
        className="min-w-0"
      >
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

      <DirectContact email={email} instagramHandle={instagramHandle} instagramUrl={instagramUrl} className="lg:hidden" />
    </div>
  );
}

function DirectContact({
  email,
  instagramHandle,
  instagramUrl,
  className,
}: ContactFormProps & { className?: string }) {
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
  field: FormField;
  index: number;
  value: string;
  error?: string;
  onChange: (value: string) => void;
};

/** A numbered, underlined field. The rule draws across in ink on focus. */
function Field({ field, index, value, error, onChange }: FieldProps) {
  const id = `field-${field.name}`;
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
