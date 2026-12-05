"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { type FormEvent, useEffect, useRef, useState } from "react";
import { contact } from "../../../content/contact";
import s from "./contact.module.css";

const f = contact.form;
type Errors = Partial<Record<"name" | "phone", string>>;

/** A phone number with its country code: a leading + or 00 and at least 8 digits. */
const validPhone = (v: string) => /^(\+|00)/.test(v.trim()) && v.replace(/\D/g, "").length >= 8;

/**
 * The contact form (docs/cta-system.md §3). Prototype: it checks the two required fields and opens the thank-you page.
 * Without JavaScript the browser checks `required` and the form goes to the same page.
 */
export function Form() {
  const router = useRouter();
  const [errors, setErrors] = useState<Errors>({});
  const form = useRef<HTMLFormElement>(null);
  const topic = useRef<HTMLTextAreaElement>(null);
  const summary = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    // With JavaScript the form checks itself and announces errors in text.
    if (form.current) form.current.noValidate = true;
    const t = new URLSearchParams(window.location.search).get("topic");
    if (t && topic.current && !topic.current.value) topic.current.value = f.topicPrefill(t.slice(0, 80));
  }, []);

  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const next: Errors = {};
    if (!String(data.get("name") ?? "").trim()) next.name = f.errors.name;
    if (!validPhone(String(data.get("phone") ?? ""))) next.phone = f.errors.phone;
    setErrors(next);
    if (Object.keys(next).length) {
      requestAnimationFrame(() => summary.current?.focus());
      return;
    }
    router.push("/contact/thank-you/");
  };

  const err = (k: keyof Errors) =>
    errors[k] ? (
      <p className={s.error} id={`${k}-error`}>
        {errors[k]}
      </p>
    ) : null;

  return (
    <form className={s.form} action="/contact/thank-you/" method="get" ref={form} onSubmit={submit} aria-labelledby="form-title">
      <h2 id="form-title" className="sr">
        {f.label}
      </h2>
      {Object.keys(errors).length > 0 && (
        <p className={s.summary} ref={summary} tabIndex={-1} role="alert">
          {f.errors.summary}
        </p>
      )}

      <div className={s.row}>
        <div className={s.field}>
          <label htmlFor="name">
            {f.fields.name} <span className={s.req}>{f.required}</span>
          </label>
          <input id="name" name="name" type="text" autoComplete="name" required aria-invalid={!!errors.name} aria-describedby={errors.name ? "name-error" : undefined} />
          {err("name")}
        </div>
        <div className={s.field}>
          <label htmlFor="phone">
            {f.fields.phone} <span className={s.req}>{f.required}</span>
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            required
            aria-invalid={!!errors.phone}
            aria-describedby={errors.phone ? "phone-hint phone-error" : "phone-hint"}
          />
          <p className={s.hint} id="phone-hint">
            {f.fields.phoneHint}
          </p>
          {err("phone")}
        </div>
      </div>

      <div className={s.row}>
        <div className={s.field}>
          <label htmlFor="email">{f.fields.email}</label>
          <input id="email" name="email" type="email" autoComplete="email" />
        </div>
        <div className={s.field}>
          <label htmlFor="company">{f.fields.company}</label>
          <input id="company" name="company" type="text" autoComplete="organization" />
        </div>
      </div>

      <div className={s.field}>
        <label htmlFor="time">{f.fields.time}</label>
        <input id="time" name="time" type="text" aria-describedby="time-hint" />
        <p className={s.hint} id="time-hint">
          {f.fields.timeHint}
        </p>
      </div>

      <div className={s.field}>
        <label htmlFor="topic">{f.fields.topic}</label>
        <textarea id="topic" name="topic" rows={4} ref={topic} />
      </div>

      <label className={s.check}>
        <input type="checkbox" name="whatsapp" value="yes" />
        <span>{f.fields.whatsapp}</span>
      </label>

      <div className={s.send}>
        <button className="btn" type="submit">
          {f.submit}
        </button>
        <p className="quiet">
          {f.privacy}{" "}
          <Link className={s.plink} href="/privacy/">
            {f.privacyLink}
          </Link>
        </p>
      </div>
    </form>
  );
}
