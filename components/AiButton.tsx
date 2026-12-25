"use client";

import { useEffect, useState } from "react";
import { ArrowUpRight, Check, Copy } from "lucide-react";
import { ADD_TO_CURSOR, ADD_TO_VSCODE, ASK_CHATGPT, ASK_CLAUDE, INSTALLS } from "@/lib/aiLinks";
import { useReducedMotion } from "@/lib/hooks";
import { withBase } from "@/lib/withBase";
import { LogoMark } from "@/components/LogoMark";
import { Modal } from "@/components/Modal";

const OPTIONS = [
  { id: "claude", label: "Ask Claude about me", note: "Opens Claude with a question filled in", tone: "text-[#e08a6c]" },
  { id: "openai", label: "Ask ChatGPT about me", note: "Opens ChatGPT with a question filled in", tone: "" },
  { id: "copy", label: "Copy me as Markdown", note: "Paste my profile into any AI chat", tone: "text-accent" },
] as const;

const Mark = ({ o }: { o: (typeof OPTIONS)[number] }) =>
  o.id === "copy" ? <Copy aria-hidden="true" className={`size-5 shrink-0 ${o.tone}`} /> : <LogoMark id={o.id} className={`size-5 shrink-0 ${o.tone}`} />;

type CopyState = "idle" | "done" | "failed";

function useCopy(getText: () => string | Promise<string>) {
  const [state, setState] = useState<CopyState>("idle");
  useEffect(() => {
    if (state === "idle") return;
    const t = setTimeout(() => setState("idle"), 2600);
    return () => clearTimeout(t);
  }, [state]);
  const copy = async () => {
    try {
      const text = getText();
      if (typeof text === "string") await navigator.clipboard.writeText(text);
      // Safari only allows a copy after a download if the clipboard is given the promise.
      else await navigator.clipboard.write([new ClipboardItem({ "text/plain": text.then((t) => new Blob([t], { type: "text/plain" })) })]);
      setState("done");
    } catch {
      setState("failed");
    }
  };
  return { state, copy };
}

const fetchProfile = async () => {
  const res = await fetch(withBase("/llms-full.txt"));
  if (!res.ok) throw new Error(`Profile request failed: ${res.status}`);
  return res.text();
};

const ROW = "flex min-h-16 w-full items-center gap-4 rounded-2xl border border-line px-5 py-3 text-left transition-colors hover:border-accent/60 hover:bg-text/[0.04] data-[first=true]:border-accent/70 data-[first=true]:bg-accent/10";

function AiOptions({ first }: { first: string }) {
  const [tab, setTab] = useState(INSTALLS[0].id);
  const active = INSTALLS.find((i) => i.id === tab)!;
  const profile = useCopy(fetchProfile);
  const command = useCopy(() => active.code);
  const external = { target: "_blank", rel: "noopener noreferrer" };

  return (
    <>
      <p className="mt-3 text-muted">Let your own assistant check how I fit your role or project.</p>
      <ul className="mt-6 grid gap-3">
        {OPTIONS.map((o) => {
          const body = (label: string, note: string) => (
            <>
              <Mark o={o} />
              <span className="grow"><span className="block font-semibold">{label}</span><span className="block text-[0.9rem] text-muted">{note}</span></span>
            </>
          );
          return (
            <li key={o.id}>
              {o.id === "copy" ? (
                <button type="button" onClick={profile.copy} data-first={first === o.id} className={ROW}>
                  {body(profile.state === "done" ? "Copied" : o.label, profile.state === "done" ? "Paste it into any AI chat" : profile.state === "failed" ? "Your browser blocked the copy. Open the text file below." : o.note)}
                  <span role="status" className="sr-only">{profile.state === "done" ? "Profile copied" : profile.state === "failed" ? "Copy failed" : ""}</span>
                  {profile.state === "done" && <Check aria-hidden="true" className="size-5 text-accent" />}
                </button>
              ) : (
                <a href={o.id === "claude" ? ASK_CLAUDE : ASK_CHATGPT} {...external} data-first={first === o.id} className={ROW}>
                  {body(o.label, o.note)}<ArrowUpRight aria-hidden="true" className="size-5 shrink-0 text-muted" />
                </a>
              )}
            </li>
          );
        })}
      </ul>

      <details className="mt-5 border-t border-line pt-3">
        <summary className="flex min-h-11 items-center font-semibold">Add me to your coding agent</summary>
        <div role="group" aria-label="Install method" className="mt-2 flex flex-wrap gap-2">
          {INSTALLS.map((i) => (
            <button key={i.id} type="button" aria-pressed={tab === i.id} onClick={() => setTab(i.id)} className="inline-flex min-h-11 items-center gap-2 rounded-full border border-line px-4 text-[0.9rem] font-semibold text-muted transition-colors hover:text-text aria-pressed:border-accent/60 aria-pressed:bg-text/[0.07] aria-pressed:text-text">
              <LogoMark id={i.logo} className="size-4" />{i.label}
            </button>
          ))}
        </div>
        <pre className="mt-3 whitespace-pre-wrap rounded-2xl border border-line bg-ink/80 p-4 font-mono text-[0.8rem] leading-relaxed text-soft [overflow-wrap:anywhere]"><code>{active.code}</code></pre>
        <div className="mt-2 flex flex-wrap items-center gap-x-5 gap-y-1">
          <button type="button" onClick={command.copy} className="inline-flex min-h-11 items-center gap-2 font-semibold">
            {command.state === "done" ? <Check aria-hidden="true" className="size-4 text-accent" /> : <Copy aria-hidden="true" className="size-4" />}
            <span aria-live="polite">{command.state === "done" ? "Copied" : command.state === "failed" ? "Select the text to copy" : "Copy command"}</span>
          </button>
          <a className="text-link" href={ADD_TO_CURSOR}>Cursor</a>
          <a className="text-link" href={ADD_TO_VSCODE} {...external}>VS Code</a>
          <a className="text-link" href={withBase("/llms-full.txt")} {...external}>Text file</a>
        </div>
      </details>
    </>
  );
}

/** One button that cycles through the ways to use my profile with AI. A click opens all of them. */
export function AiButton({ className = "btn btn-ghost" }: { className?: string }) {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const [first, setFirst] = useState<string | null>(null);
  const reduced = useReducedMotion();
  const still = reduced || paused || first !== null;

  useEffect(() => {
    if (still) return;
    const t = setInterval(() => setI((n) => (n + 1) % OPTIONS.length), 2600);
    return () => clearInterval(t);
  }, [still]);

  return (
    <>
      <button type="button" aria-haspopup="dialog" aria-label={`${OPTIONS[i].label}. Opens all AI options`} className={className} onClick={() => setFirst(OPTIONS[i].id)}
        onPointerEnter={() => setPaused(true)} onPointerLeave={() => setPaused(false)} onFocus={() => setPaused(true)} onBlur={() => setPaused(false)}>
        {/* All labels share one cell, so the button keeps the width of the longest. */}
        <span aria-hidden="true" className="grid overflow-hidden">
          {OPTIONS.map((o, n) => (
            <span key={o.id} data-state={n === i ? "in" : n === (i + OPTIONS.length - 1) % OPTIONS.length ? "out" : "wait"} className="swap col-start-1 row-start-1 flex items-center justify-center gap-2.5 whitespace-nowrap"><Mark o={o} />{o.label}</span>
          ))}
        </span>
      </button>
      <Modal open={first !== null} onClose={() => setFirst(null)} title="Ask AI about me">{first && <AiOptions first={first} />}</Modal>
    </>
  );
}
