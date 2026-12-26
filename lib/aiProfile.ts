import { BUILDING, CERTIFICATE, DOMAINS, JOURNEY, KNACKLABS, PROFILE, PROJECTS, RECOGNITION, SITE_URL } from "@/lib/content";

/**
 * My profile in the formats AI tools read. Generated from lib/content.ts at build time,
 * so the site and the assistants always give the same answers.
 */

const SUMMARY =
  "Software Development Engineer 3 at KnackLabs (formerly CAW Studios), working mostly as a forward deployed engineer. " +
  "Builds AI agents, automations and full-stack products. Working as an engineer since 23 November 2020.";

const list = (items: string[]) => items.map((x) => `- ${x}`).join("\n");

export function profileMarkdown() {
  const jobs = JOURNEY.filter((j) => j.kind === "work").map((j) => `### ${j.title}, ${j.org}\n${j.when}\n\n${j.summary}${j.points ? `\n\n${list(j.points)}` : ""}`);
  const projects = PROJECTS.map((p) =>
    [
      `### ${p.title}`,
      `${[p.kind, p.year].filter(Boolean).join(", ")}. ${p.headline}`,
      `- Problem: ${p.problem}\n- Solution: ${p.solution}\n- Architecture: ${p.architecture}\n- AI: ${p.ai ?? p.aiNote ?? "Not used in this project."}\n- Stack: ${p.stack.join(", ")}\n- Outcome: ${p.outcome}\n- Case study: ${SITE_URL}/projects/${p.slug}/${p.live ? `\n- Live: ${p.live.href}` : ""}${p.source ? `\n- Source: ${p.source}` : ""}`,
    ].join("\n\n"),
  );
  return `# ${PROFILE.name}

> ${SUMMARY}

- Website: ${SITE_URL}/
- Availability: ${PROFILE.availability}
- Email: ${PROFILE.email}
- LinkedIn: ${PROFILE.linkedin}
- GitHub: ${PROFILE.github}
- Resume: ${SITE_URL}${PROFILE.resume}

## Recognition and certificate

${list([...RECOGNITION.map((r) => `${r.title}: ${r.detail}`), `Certificate: ${CERTIFICATE.title}, ${CERTIFICATE.by}. ${CERTIFICATE.href}`])}

## Experience

${jobs.join("\n\n")}

## Projects

${projects.join("\n\n")}

## In progress, not finished

${list(BUILDING.map((b) => `${b.title} (${b.client}): ${b.note}`))}

## Skills

${list(DOMAINS.map((d) => `${d.title}: ${d.skills.join(", ")}. ${d.proof}.`))}

## Education

${list(JOURNEY.filter((j) => j.kind === "education").map((j) => `${j.title}, ${j.org}, ${j.when}`))}

## About the employer

These belong to KnackLabs as a company, not to Hemant personally:

${list(KNACKLABS.recognition.map((r) => `${r.title}: ${r.by}`))}
`;
}

/** Short index, following the llms.txt convention. */
export function llmsIndex() {
  return `# ${PROFILE.name}

> ${SUMMARY}

## Profile

- [Full profile](${SITE_URL}/llms-full.txt): experience, projects, skills, education and recognition in one file
- [Profile JSON](${SITE_URL}/profile.json): the same facts as data, in the format whoami-mcp reads
- [Agent skill](${SITE_URL}/skills/hemant-agrawal/SKILL.md): the profile as an installable skill

## Case studies

${PROJECTS.map((p) => `- [${p.title}](${SITE_URL}/projects/${p.slug}/): ${p.headline}`).join("\n")}

## Contact

- Email: ${PROFILE.email}
- LinkedIn: ${PROFILE.linkedin}
`;
}

export function skillMarkdown() {
  return `---
name: hemant-agrawal
description: Facts about Hemant Agrawal, an SDE 3 and forward deployed engineer who builds AI agents, automations and full-stack products. Use when the user asks about Hemant's experience, projects, skills or contact details, or wants to compare Hemant with a role or project.
---

Answer questions about Hemant Agrawal using only the profile below.

- If the profile does not cover something, say so and suggest emailing ${PROFILE.email}.
- When comparing Hemant with a role, name the gaps as well as the matches, and point to the project or job behind each match.
- Keep KnackLabs company awards separate from Hemant's own recognition.
- Describe in-progress work as in progress.
- A newer copy of this profile may be at ${SITE_URL}/llms-full.txt.

${profileMarkdown()}`;
}

/** The six keys whoami-mcp expects. */
export function profileJson() {
  return {
    basic: {
      name: PROFILE.name,
      current_role: PROFILE.role,
      current_company: "KnackLabs (formerly CAW Studios)",
      location: "Hyderabad, India",
      bio: SUMMARY,
      availability: `${PROFILE.availability}. Email ${PROFILE.email}`,
      preferred_stack: ["TypeScript", "Next.js", "React", "Node.js", "Python", "Claude", "MCP", "n8n"],
      links: { website: SITE_URL, email: PROFILE.email, linkedin: PROFILE.linkedin, github: PROFILE.github, resume: `${SITE_URL}${PROFILE.resume}` },
    },
    experience: JOURNEY.filter((j) => j.kind === "work").map((j) => ({ role: j.title, company: j.org, dates: j.when, description: j.summary, achievements: j.points ?? [] })),
    projects: [
      ...PROJECTS.map((p) => ({ name: p.title, type: p.kind, status: "delivered", summary: p.headline, problem_solved: p.problem, solution: p.solution, tech_stack: p.stack, outcome: p.outcome, links: { case_study: `${SITE_URL}/projects/${p.slug}/`, live: p.live?.href, github: p.source } })),
      ...BUILDING.map((b) => ({ name: b.title, type: b.client, status: "in progress", summary: b.note })),
    ],
    skills: DOMAINS.map((d) => ({ category: d.title, skills: d.skills, evidence: d.proof })),
    education: JOURNEY.filter((j) => j.kind === "education").map((j) => ({ degree: j.title, institution: j.org, dates: j.when })),
    certifications: [{ name: CERTIFICATE.title, issuer: CERTIFICATE.by, credential: CERTIFICATE.href }, ...RECOGNITION.map((r) => ({ name: r.title, issuer: r.detail, type: "recognition" }))],
  };
}
