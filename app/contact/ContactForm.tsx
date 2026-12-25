"use client";

import { useRef, useState, FormEvent } from "react";
import emailjs from "@emailjs/browser";
import { PROFILE } from "@/lib/content";

const ROLE_LABELS: Record<string, string> = {
  developer: "Fellow Developer",
  "project-owner": "Project Owner",
  recruiter: "Recruiter / Hiring",
  other: "Something Else",
};

const SERVICE_ID = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID;
const TEMPLATE_ID = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID;
const PUBLIC_KEY = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY;

type Status = "idle" | "sending" | "success" | "error";

export function ContactForm() {
  const formRef = useRef<HTMLFormElement>(null);
  const [status, setStatus] = useState<Status>("idle");

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = formRef.current;
    if (!form) return;
    const fd = new FormData(form);
    const kind = (fd.get("kind") || "other").toString();
    const name = (fd.get("name") || "").toString().trim();
    const email = (fd.get("email") || "").toString().trim();
    const company = (fd.get("company") || "").toString().trim();
    const subject = (fd.get("subject") || "").toString().trim();
    const message = (fd.get("message") || "").toString().trim();

    if (!form.checkValidity() || !name || !subject || !message) {
      form.reportValidity();
      return;
    }

    if (!SERVICE_ID || !TEMPLATE_ID || !PUBLIC_KEY) {
      console.error("EmailJS env vars missing");
      setStatus("error");
      return;
    }

    setStatus("sending");
    try {
      await emailjs.send(
        SERVICE_ID,
        TEMPLATE_ID,
        {
          role: ROLE_LABELS[kind] || "Hello",
          from_name: name,
          from_email: email,
          reply_to: email,
          company: company || "—",
          subject,
          message,
        },
        { publicKey: PUBLIC_KEY },
      );
      form.reset();
      setStatus("success");
    } catch (err) {
      console.error("EmailJS send failed", err);
      setStatus("error");
    }
  };

  return (
    <form id="message-form" className="glass scroll-mt-24 rounded-panel p-5 sm:p-8" ref={formRef} onSubmit={onSubmit} noValidate>
      <fieldset className="field">
        <legend>I&apos;m reaching out as a</legend>
        <div className="grid gap-2 sm:grid-cols-2">
          {Object.entries(ROLE_LABELS).map(([value, label], i) => (
            <label key={value} className="!mb-0 flex min-h-12 items-center gap-3 rounded-xl border border-line px-4 !font-medium transition-colors has-checked:border-cyan has-checked:bg-cyan/10 has-focus-visible:outline-2 has-focus-visible:outline-cyan">
              <input type="radio" name="kind" value={value} defaultChecked={i === 0} className="size-4 accent-cyan" />
              {label}
            </label>
          ))}
        </div>
      </fieldset>

      <div className="mt-6 grid gap-5 sm:grid-cols-2">
        <div className="field">
          <label htmlFor="name">Your name</label>
          <input type="text" id="name" name="name" required autoComplete="name" />
        </div>
        <div className="field">
          <label htmlFor="email">Email</label>
          <input type="email" id="email" name="email" required autoComplete="email" />
        </div>
        <div className="field">
          <label htmlFor="company">Company (optional)</label>
          <input type="text" id="company" name="company" autoComplete="organization" />
        </div>
        <div className="field">
          <label htmlFor="subject">Subject</label>
          <input type="text" id="subject" name="subject" required />
        </div>
        <div className="field sm:col-span-2">
          <label htmlFor="message">Message</label>
          <textarea id="message" name="message" required rows={6} placeholder="What are you working on, and where could I help?" />
        </div>
      </div>

      <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3">
        <button type="submit" className="btn btn-primary disabled:cursor-wait disabled:opacity-60" disabled={status === "sending"}>
          {status === "sending" ? "Sending…" : "Send message"}
        </button>
        <p className="text-[0.92rem] text-muted">I usually reply within 48 hours.</p>
      </div>

      <div role="status">
        {status === "success" && (
          <p className="mt-6 rounded-xl border border-cyan/50 bg-cyan/10 px-5 py-4">Message sent. I read every one personally and will reply by email.</p>
        )}
        {status === "error" && (
          <p className="mt-6 rounded-xl border border-[#ff7b8a]/60 bg-[#ff7b8a]/10 px-5 py-4">
            Your message was not sent. Your text is still here, so you can try again or email{" "}
            <a className="text-link" href={`mailto:${PROFILE.email}`}>{PROFILE.email}</a>.
          </p>
        )}
      </div>
    </form>
  );
}
