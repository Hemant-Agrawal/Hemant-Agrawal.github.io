import { BUILDING, PROFILE, PROJECTS, RECOGNITION, SERVICES } from "@/lib/content";
import { yearsOfExperience } from "@/lib/experience";

/**
 * Prepared answers for the chat, used when the AI backend is not configured or not
 * reachable. Built from lib/content.ts. Returns trusted HTML; never include user input.
 */
const link = (href: string, text: string) => `<a href="${href}">${text}</a>`;
const mail = link(`mailto:${PROFILE.email}`, PROFILE.email);
const project = (slug: string) => { const p = PROJECTS.find((x) => x.slug === slug)!; return `<li>${link(`/projects/${slug}/`, p.title)}: ${p.headline}</li>`; };

const ANSWERS: { match: RegExp; html: () => string }[] = [
  { match: /contact|email|e-mail|reach|call|phone|whatsapp|touch|talk|meet/i, html: () => `Leave your email on ${link("/contact/", "the contact page")}, or write to ${mail}. Hemant usually replies within 48 hours.` },
  { match: /hire|hiring|freelance|available|availability|role|job|cost|price|rate|budget|help (me|us)|service|business/i, html: () => `${PROFILE.availability}. Hemant can help you with:<ul>${SERVICES.map((s) => `<li>${s.title}</li>`).join("")}</ul><p>${link("/contact/", "Leave your email")} and Hemant will reach out about the details.</p>` },
  { match: /resume|résumé|\bcv\b/i, html: () => `Here is ${link(`https://hemant-agrawal.github.io${PROFILE.resume}`, "Hemant's resume")}.` },
  { match: /award|recogni|achiev|certif/i, html: () => `Recognition so far:<ul>${RECOGNITION.map((r) => `<li>${r.title}: ${r.detail}</li>`).join("")}</ul>` },
  { match: /stack|tech|skill|tool|language|framework|react|node|python/i, html: () => `Mostly TypeScript, React, Next.js and Node.js, with Python when it fits. For AI work: Claude, OpenAI, MCP, n8n, LangChain and LangGraph. The ${link("/experience/", "experience page")} has the full list.` },
  { match: /\bai\b|agent|automat|llm|claude|gpt|mcp|n8n|project|built|build|work on|portfolio/i, html: () => `Good places to start:<ul>${["travel-back-office-assistant", "whatsapp-patient-onboarding", "whoami-mcp"].map(project).join("")}</ul><p>In progress: ${BUILDING.map((b) => b.title.toLowerCase()).join(" and ")}.</p>` },
  { match: /experience|career|company|companies|knacklabs|caw|year|background|education|degree|study/i, html: () => `${yearsOfExperience(new Date())}+ years of engineering. Now SDE 3 at KnackLabs (formerly CAW Studios), before that Fixcraft and Innostax. MCA from Chandigarh University. More on the ${link("/experience/", "experience page")}.` },
  { match: /who|about|hemant|introduc|tell me|what do/i, html: () => `Hemant is an SDE 3 at KnackLabs, working mostly as a forward deployed engineer: sitting with a team, finding what slows them down, then building the AI agent, automation or product that fixes it. ${yearsOfExperience(new Date())}+ years of experience.` },
];

export function quickAnswer(question: string): string {
  return ANSWERS.find((a) => a.match.test(question))?.html()
    ?? `I don't have an answer ready for that one. Ask about Hemant's work, stack or experience, or write to ${mail}.`;
}
