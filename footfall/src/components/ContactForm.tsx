"use client";

import { FormEvent, useRef, useState } from "react";
import { FieldErrorMessage } from "@/components/AuthForm";
import { submitContact } from "@/lib/api";
import {
  focusFirstInvalidField,
  normalizePhone,
  toFieldErrors,
  validateEmail,
  validateName,
  validateOptionalText,
  validatePhone,
  validateRequiredText,
} from "@/lib/validation";

const ENQUIRY_OPTIONS = [
  "Brand / activation",
  "Event or exhibition",
  "Venue partnership",
  "Destination experience",
  "Media / press",
  "Other",
] as const;

const COUNTRY_CODES = [
  { code: "+971", label: "+971" },
  { code: "+966", label: "+966" },
  { code: "+974", label: "+974" },
  { code: "+973", label: "+973" },
  { code: "+968", label: "+968" },
  { code: "+44", label: "+44" },
  { code: "+1", label: "+1" },
] as const;

type FieldName =
  | "name"
  | "company"
  | "email"
  | "telephone"
  | "enquiry"
  | "message";

const FIELD_ORDER: FieldName[] = [
  "name",
  "company",
  "email",
  "telephone",
  "enquiry",
  "message",
];

type FormValues = Record<FieldName, string>;

const emptyValues: FormValues = {
  name: "",
  company: "",
  email: "",
  telephone: "",
  enquiry: "",
  message: "",
};

function fieldClass(hasError?: string) {
  return `w-full rounded-[0.35rem] bg-transparent px-3.5 py-2.5 text-[0.82rem] normal-case tracking-normal text-white outline-none transition placeholder:text-white/45 [color-scheme:dark] ${
    hasError
      ? "border border-red-400/70 focus:border-red-300"
      : "border border-[#e6b92e]/70 focus:border-[#f2cc4d]"
  }`;
}

function IconPlane() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor" aria-hidden>
      <path d="M3.05 11.08 20.7 3.15a.85.85 0 0 1 1.1 1.08L14.4 21.1a.9.9 0 0 1-1.7-.12l-2-6.7-6.7-2a.9.9 0 0 1-.0-1.7Z" />
    </svg>
  );
}

export function ContactForm() {
  const formRef = useRef<HTMLFormElement>(null);
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const [countryCode, setCountryCode] = useState("+971");
  const [values, setValues] = useState<FormValues>(emptyValues);
  const [errors, setErrors] = useState<Partial<Record<FieldName, string>>>({});
  const [touched, setTouched] = useState<Partial<Record<FieldName, boolean>>>(
    {},
  );

  function setField(field: FieldName, value: string) {
    setValues((prev) => ({ ...prev, [field]: value }));
  }

  function setFieldError(field: FieldName, message: string | null) {
    setErrors((prev) => {
      const next = { ...prev };
      if (message) next[field] = message;
      else delete next[field];
      return next;
    });
  }

  function markTouched(field: FieldName) {
    setTouched((prev) => ({ ...prev, [field]: true }));
  }

  function fullPhone(local = values.telephone) {
    const digits = local.trim();
    if (!digits) return "";
    if (digits.startsWith("+")) return digits;
    return `${countryCode} ${digits}`.trim();
  }

  function messageFor(
    field: FieldName,
    nextValues: FormValues = values,
  ): string | null {
    switch (field) {
      case "name":
        return validateName(nextValues.name);
      case "company":
        return validateOptionalText(
          nextValues.company,
          "Company / organization",
        );
      case "email":
        return validateEmail(nextValues.email);
      case "telephone":
        return validatePhone(fullPhone(nextValues.telephone), false);
      case "enquiry":
        return nextValues.enquiry.trim()
          ? null
          : "Please select the nature of your enquiry.";
      case "message":
        return validateRequiredText(nextValues.message, "Message", 5);
      default:
        return null;
    }
  }

  function validateField(field: FieldName, override?: string) {
    const nextValues =
      override === undefined ? values : { ...values, [field]: override };
    setFieldError(field, messageFor(field, nextValues));
  }

  function validateAll(): boolean {
    const next = toFieldErrors({
      name: messageFor("name"),
      company: messageFor("company"),
      email: messageFor("email"),
      telephone: messageFor("telephone"),
      enquiry: messageFor("enquiry"),
      message: messageFor("message"),
    });
    setErrors(next);
    setTouched({
      name: true,
      company: true,
      email: true,
      telephone: true,
      enquiry: true,
      message: true,
    });
    const invalid = Object.keys(next).length > 0;
    if (invalid) {
      focusFirstInvalidField(
        next,
        FIELD_ORDER,
        (field) =>
          formRef.current?.querySelector<HTMLElement>(`[name="${field}"]`) ??
          null,
      );
    }
    return !invalid;
  }

  function onChange(field: FieldName, value: string) {
    setField(field, value);
    if (touched[field] || errors[field]) {
      validateField(field, value);
    }
  }

  function onBlur(field: FieldName) {
    markTouched(field);
    validateField(field);
  }

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!validateAll()) return;

    setSubmitting(true);
    setSubmitError("");

    try {
      const phone = fullPhone();
      await submitContact({
        name: values.name.trim(),
        company: values.company.trim() || "—",
        email: values.email.trim(),
        telephone: phone ? normalizePhone(phone) : undefined,
        goal: values.enquiry.trim() || undefined,
        message: values.message.trim(),
      });
      setSubmitted(true);
    } catch (err) {
      setSubmitError(
        err instanceof Error
          ? err.message
          : "Failed to submit. Please try again.",
      );
    } finally {
      setSubmitting(false);
    }
  }

  const cardClass =
    "relative rounded-[1.35rem] border border-[#e6b92e]/75 bg-[#07101c]/82 p-5 shadow-[0_0_0_1px_rgba(230,185,46,0.28),0_0_36px_rgba(230,185,46,0.22),0_24px_70px_rgba(0,0,0,0.5)] backdrop-blur-[3px] sm:p-7";

  if (submitted) {
    return (
      <div className={`${cardClass} self-end px-6 py-10 text-center lg:mt-auto`}>
        <h2 className="font-display text-[1.35rem] font-semibold uppercase tracking-[0.12em] text-[#f2cc4d]">
          Thank you
        </h2>
        <p className="mt-4 text-sm leading-relaxed text-white/85">
          Your message has been received. The FOOTFALL team will get back to you
          shortly.
        </p>
      </div>
    );
  }

  return (
    <form ref={formRef} onSubmit={onSubmit} noValidate className={cardClass}>
      <h2 className="font-display text-[clamp(1.2rem,2.5vw,1.7rem)] font-semibold uppercase tracking-[0.08em] text-[#f2cc4d]">
        Send us a message
      </h2>
      <p className="mt-2 max-w-md text-[0.62rem] font-medium uppercase leading-relaxed tracking-[0.16em] text-white/80 sm:text-[0.68rem]">
        Tell us about your project, event, or enquiry and our team will get back
        to you shortly.
      </p>

      <div className="mt-6 grid gap-3.5 sm:grid-cols-2">
        <label className="block">
          <span className="sr-only">Full name (required)</span>
          <input
            name="name"
            type="text"
            autoComplete="name"
            placeholder="Full Name *"
            value={values.name}
            onChange={(e) => onChange("name", e.target.value)}
            onBlur={() => onBlur("name")}
            maxLength={120}
            aria-invalid={Boolean(errors.name)}
            className={fieldClass(errors.name)}
          />
          <FieldErrorMessage error={errors.name} />
        </label>

        <label className="block">
          <span className="sr-only">Company or organization</span>
          <input
            name="company"
            type="text"
            autoComplete="organization"
            placeholder="Company / Organization"
            value={values.company}
            onChange={(e) => onChange("company", e.target.value)}
            onBlur={() => onBlur("company")}
            maxLength={160}
            aria-invalid={Boolean(errors.company)}
            className={fieldClass(errors.company)}
          />
          <FieldErrorMessage error={errors.company} />
        </label>

        <label className="block">
          <span className="sr-only">Email address (required)</span>
          <input
            name="email"
            type="email"
            autoComplete="email"
            placeholder="Email Address *"
            value={values.email}
            onChange={(e) => onChange("email", e.target.value)}
            onBlur={() => onBlur("email")}
            aria-invalid={Boolean(errors.email)}
            className={fieldClass(errors.email)}
          />
          <FieldErrorMessage error={errors.email} />
        </label>

        <div>
          <span className="sr-only">Phone number</span>
          <div className="flex gap-2">
            <select
              aria-label="Country code"
              value={countryCode}
              onChange={(e) => setCountryCode(e.target.value)}
              className="w-[5.4rem] shrink-0 appearance-none rounded-[0.35rem] border border-[#e6b92e]/70 bg-transparent bg-[length:12px] bg-[right_0.55rem_center] bg-no-repeat px-2.5 py-2.5 text-[0.82rem] text-white outline-none focus:border-[#f2cc4d] [color-scheme:dark]"
              style={{
                backgroundImage:
                  "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='8' viewBox='0 0 12 8'%3E%3Cpath fill='%23e6b92e' d='M1 1.2 6 6.2 11 1.2'/%3E%3C/svg%3E\")",
              }}
            >
              {COUNTRY_CODES.map((item) => (
                <option key={item.code} value={item.code}>
                  {item.label}
                </option>
              ))}
            </select>
            <input
              name="telephone"
              type="tel"
              inputMode="tel"
              autoComplete="tel"
              placeholder="Phone Number"
              value={values.telephone}
              onChange={(e) =>
                onChange(
                  "telephone",
                  e.target.value.replace(/[^\d+\s().-]/g, ""),
                )
              }
              onBlur={() => onBlur("telephone")}
              maxLength={20}
              aria-invalid={Boolean(errors.telephone)}
              className={fieldClass(errors.telephone)}
            />
          </div>
          <FieldErrorMessage error={errors.telephone} />
        </div>
      </div>

      <label className="mt-3.5 block">
        <span className="sr-only">Nature of enquiry (required)</span>
        <select
          name="enquiry"
          value={values.enquiry}
          onChange={(e) => onChange("enquiry", e.target.value)}
          onBlur={() => onBlur("enquiry")}
          aria-invalid={Boolean(errors.enquiry)}
          className={`${fieldClass(errors.enquiry)} appearance-none bg-[length:12px] bg-[right_0.85rem_center] bg-no-repeat pr-10`}
          style={{
            backgroundImage:
              "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='8' viewBox='0 0 12 8'%3E%3Cpath fill='%23e6b92e' d='M1 1.2 6 6.2 11 1.2'/%3E%3C/svg%3E\")",
          }}
        >
          <option value="">Nature of Enquiry *</option>
          {ENQUIRY_OPTIONS.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
        <FieldErrorMessage error={errors.enquiry} />
      </label>

      <label className="mt-3.5 block">
        <span className="sr-only">Your message (required)</span>
        <textarea
          name="message"
          rows={4}
          placeholder="Your Message *"
          value={values.message}
          onChange={(e) => onChange("message", e.target.value)}
          onBlur={() => onBlur("message")}
          aria-invalid={Boolean(errors.message)}
          className={`${fieldClass(errors.message)} min-h-[5.25rem] resize-y`}
        />
        <FieldErrorMessage error={errors.message} />
      </label>

      {submitError ? (
        <p className="mt-4 text-sm text-red-300" role="alert">
          {submitError}
        </p>
      ) : null}

      <div className="mt-7 flex justify-center">
        <button
          type="submit"
          disabled={submitting}
          className="inline-flex items-center gap-2.5 rounded-full border border-[#f7d764] bg-gradient-to-b from-[#f7d764] to-[#c9971f] px-9 py-2.5 text-[0.7rem] font-bold uppercase tracking-[0.16em] text-[#1a1404] shadow-[0_0_24px_rgba(230,185,46,0.45)] transition hover:brightness-110 disabled:opacity-70"
        >
          {submitting ? "Sending…" : "Send message"}
          <IconPlane />
        </button>
      </div>
    </form>
  );
}
