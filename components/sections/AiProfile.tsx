"use client";

import { useEffect, useState } from "react";
import { Check, Copy, FileText } from "lucide-react";
import { ADD_TO_CURSOR, ADD_TO_VSCODE, ASK_CHATGPT, ASK_CLAUDE, INSTALLS } from "@/lib/aiLinks";
import { withBase } from "@/lib/withBase";
import { LogoMark } from "@/components/LogoMark";
import { SectionHeading } from "@/components/motion/SectionHeading";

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

export function AiProfile() {
  const [tab, setTab] = useState(INSTALLS[0].id);
  const active = INSTALLS.find((i) => i.id === tab)!;
  const profile = useCopy(fetchProfile);
  const command = useCopy(() => active.code);
  const external = { target: "_blank", rel: "noopener noreferrer" };

  return (
    <section id="ai-profile" className="section-y">
      <div className="wrap grid items-center gap-12 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
        <div>
          <SectionHeading title="Give My Profile to Your AI">
            <p>Ask your own assistant about my work, or check how I fit a role. It reads the same facts as this site.</p>
          </SectionHeading>
          <div className="mt-9 grid gap-3 sm:grid-cols-2">
            <a href={ASK_CLAUDE} {...external} className="btn btn-primary"><LogoMark id="claude" className="size-5 text-[#c4532d]" />Ask Claude about me</a>
            <a href={ASK_CHATGPT} {...external} className="btn btn-ghost"><LogoMark id="openai" />Ask ChatGPT about me</a>
            <button type="button" onClick={profile.copy} className="btn btn-ghost">
              {profile.state === "done" ? <Check aria-hidden="true" className="size-5 text-cyan" /> : <Copy aria-hidden="true" className="size-5" />}
              {profile.state === "done" ? "Profile copied" : "Copy my profile"}
            </button>
            <a href={withBase("/llms-full.txt")} {...external} className="btn btn-ghost"><FileText aria-hidden="true" className="size-5" />View as Markdown</a>
          </div>
          <p role="status" className="mt-4 min-h-[1.6em] text-[0.92rem] text-muted">
            {profile.state === "done" ? "Paste it into any AI chat." : profile.state === "failed" ? "Your browser blocked the copy. Open View as Markdown and copy it from there." : "Claude and ChatGPT open with a question filled in. You choose whether to send it."}
          </p>
        </div>

        <div className="glass min-w-0 rounded-[26px] p-5 sm:p-8">
          <h3 className="text-2xl">Install it in your coding agent</h3>
          <div role="group" aria-label="Install method" className="mt-6 flex flex-wrap gap-2">
            {INSTALLS.map((i) => (
              <button key={i.id} type="button" aria-pressed={tab === i.id} onClick={() => setTab(i.id)} className="inline-flex min-h-11 items-center gap-2 rounded-full border border-line px-4 text-[0.92rem] font-semibold text-muted transition-colors hover:text-text aria-pressed:border-cyan/60 aria-pressed:bg-white/[0.07] aria-pressed:text-text">
                <LogoMark id={i.logo} className="size-4" />{i.label}
              </button>
            ))}
          </div>
          <div className="mt-4 rounded-2xl border border-line bg-ink/80">
            <pre className="min-h-32 whitespace-pre-wrap p-5 font-mono text-[0.84rem] leading-relaxed text-[#c3c8d3] [overflow-wrap:anywhere]"><code>{active.code}</code></pre>
            <div className="flex justify-end border-t border-line p-2">
              <button type="button" onClick={command.copy} className="inline-flex min-h-11 items-center gap-2 rounded-xl px-4 text-[0.92rem] font-semibold transition-colors hover:bg-white/[0.07]">
                {command.state === "done" ? <Check aria-hidden="true" className="size-4 text-cyan" /> : <Copy aria-hidden="true" className="size-4" />}
                <span aria-live="polite">{command.state === "done" ? "Copied" : command.state === "failed" ? "Select the text to copy" : "Copy command"}</span>
              </button>
            </div>
          </div>
          <p className="mt-4 min-h-[4.8em] text-[0.95rem] text-muted sm:min-h-[3.2em]">{active.note}</p>
          <p className="mt-4 flex flex-wrap gap-x-6 gap-y-3 border-t border-line pt-5">
            <a className="text-link" href={ADD_TO_CURSOR}>Add MCP to Cursor</a>
            <a className="text-link" href={ADD_TO_VSCODE} {...external}>Add MCP to VS Code</a>
          </p>
        </div>
      </div>
    </section>
  );
}
