"use client";

import { useId, useState, type FormEvent } from "react";
import emailjs from "@emailjs/browser";
import { Check } from "lucide-react";
import { PROFILE, TOPICS } from "@/lib/content";

const SERVICE_ID = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID;
const TEMPLATE_ID = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID;
const PUBLIC_KEY = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY;

/** Only the email is required. The message is optional, and `compact` leaves out the topics. `source` tells me which button worked. */
export function QuickContact({ source, topic: initial, autoFocus = false, compact = false }: { source: string; topic?: string; autoFocus?: boolean; compact?: boolean }) {
  const id = useId();
  const [topic, setTopic] = useState(initial ?? "");
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");
  const [sentTo, setSentTo] = useState("");
  const [mailto, setMailto] = useState(`mailto:${PROFILE.email}`);

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const email = String(fd.get("email") ?? "").trim();
    const note = String(fd.get("note") ?? "").trim();
    // Hidden field that only bots fill in.
    if (fd.get("website")) return;
    // The template uses this as the From name, and Gmail rejects an address or punctuation there.
    const sender = `${email.split("@")[0].replace(/[^a-z0-9]+/gi, " ").trim()} via portfolio`.trim();
    const about = topic || "Wants to connect";
    const subject = `Portfolio: ${about} (${email})`;
    // If sending fails, the email link opens with what they already wrote.
    setMailto(`mailto:${PROFILE.email}?subject=${encodeURIComponent(`Portfolio: ${about}`)}&body=${encodeURIComponent(note || "Hi Hemant, I would like to connect.")}`);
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
          // The template lives in the EmailJS dashboard. `name`, `email` and `title` are its default field names, and
          // the message repeats every detail, so the sender shows up whichever fields the template uses.
          role: about,
          title: about,
          name: sender,
          email,
          from_name: sender,
          from_email: email,
          reply_to: email,
          company: "—",
          source,
          subject,
          message: [`From: ${email}`, `About: ${about}`, `Button: ${source}`, `Page: ${window.location.host}${window.location.pathname}`, "", note || "They did not write a message."].join("\n"),
        },
        { publicKey: PUBLIC_KEY },
      );
      setSentTo(email);
      setStatus("success");
    } catch (err) {
      console.error("EmailJS send failed", err);
      setStatus("error");
    }
  };

  if (status === "success") {
    return (
      <div role="status" className="flex items-start gap-4 rounded-2xl border border-accent/50 bg-accent/10 p-5">
        <Check aria-hidden="true" className="mt-0.5 size-6 shrink-0 text-accent" />
        <p><strong>Got it.</strong> I will email you at <span className="[overflow-wrap:anywhere]">{sentTo}</span>, usually within 48 hours.</p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit}>
      {!compact && <fieldset>
        <legend className="mb-3 text-[0.95rem] text-muted">What is it about? (optional)</legend>
        <div className="flex flex-wrap gap-2">
          {TOPICS.map((t) => (
            <button key={t} type="button" aria-pressed={topic === t} onClick={() => setTopic(topic === t ? "" : t)} className="min-h-11 rounded-full border border-line px-4 text-[0.92rem] font-semibold text-soft transition-colors hover:border-accent/60 aria-pressed:border-accent aria-pressed:bg-accent/10 aria-pressed:text-text">{t}</button>
          ))}
        </div>
      </fieldset>}
      <div className={`field ${compact ? "" : "mt-6"}`}>
        <label htmlFor={`${id}-email`} className={compact ? "sr-only" : ""}>Your email</label>
        <input id={`${id}-email`} type="email" name="email" required autoComplete="email" placeholder={compact ? "Your email" : "you@company.com"} data-autofocus={autoFocus || undefined} />
      </div>
      <div className={`field ${compact ? "mt-3" : "mt-4"}`}>
        <label htmlFor={`${id}-note`} className={compact ? "sr-only" : ""}>What do you need help with? (optional)</label>
        <div className={`flex flex-col gap-3 ${compact ? "sm:flex-row" : ""}`}>
          {compact
            ? <input id={`${id}-note`} type="text" name="note" maxLength={1000} autoComplete="off" placeholder="What do you need? (optional)" />
            : <textarea id={`${id}-note`} name="note" rows={3} maxLength={1000} placeholder="A line or two is enough: the task, the team, the deadline." />}
          <button type="submit" disabled={status === "sending"} className={`btn btn-primary shrink-0 disabled:cursor-wait disabled:opacity-60 ${compact ? "" : "self-start"}`}>{status === "sending" ? "Sending…" : "Get in touch"}</button>
        </div>
      </div>
      <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
      <p className="mt-3 text-[0.92rem] text-muted">{compact ? "I usually reply within 48 hours, and only use your email for that." : "Only your email is required. I only use it to reply."}</p>
      <div role="status">
        {status === "error" && (
          <p className="mt-4 rounded-xl border border-[#ff7b8a]/60 bg-[#ff7b8a]/10 px-5 py-4">
            That did not send. Please email me instead, your message is already filled in: <a className="text-link" href={mailto}>{PROFILE.email}</a>.
          </p>
        )}
      </div>
    </form>
  );
}
