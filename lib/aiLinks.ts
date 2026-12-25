import { SITE_URL } from "@/lib/content";

const PROMPT = `Read ${SITE_URL}/llms-full.txt, the profile of Hemant Agrawal, an engineer who builds AI agents, automations and full-stack products. Give me a short summary of Hemant's experience and strongest projects, using only facts from that page. Then ask what role or problem I have in mind, so you can tell me how well Hemant fits and where the gaps are.`;

/** Both open a new chat with the prompt filled in. Nothing is sent until the visitor sends it. */
export const ASK_CLAUDE = `https://claude.ai/new?q=${encodeURIComponent(PROMPT)}`;
export const ASK_CHATGPT = `https://chatgpt.com/?q=${encodeURIComponent(PROMPT)}`;

const PROFILE_URL = `${SITE_URL}/profile.json`;
const SERVER = { command: "npx", args: ["-y", "whoami-mcp"], env: { PROFILE_URL } };

export const ADD_TO_CURSOR = `cursor://anysphere.cursor-deeplink/mcp/install?name=hemant-agrawal&config=${encodeURIComponent(btoa(JSON.stringify(SERVER)))}`;
export const ADD_TO_VSCODE = `https://insiders.vscode.dev/redirect/mcp/install?name=hemant-agrawal&config=${encodeURIComponent(JSON.stringify(SERVER))}`;

export const INSTALLS = [
  {
    id: "skill",
    label: "Claude skill",
    logo: "claude",
    code: `mkdir -p ~/.claude/skills/hemant-agrawal && curl -fsSL ${SITE_URL}/skills/hemant-agrawal/SKILL.md -o ~/.claude/skills/hemant-agrawal/SKILL.md`,
    note: "Adds my profile to Claude Code as a skill. It is one text file you can read first. Then type /hemant-agrawal or ask about me.",
  },
  {
    id: "mcp",
    label: "Claude MCP",
    logo: "mcp",
    code: `claude mcp add hemant-agrawal -s user -e PROFILE_URL=${PROFILE_URL} -- npx -y whoami-mcp`,
    note: "Connects Claude Code to my profile through whoami-mcp, the open-source server I published on npm.",
  },
  {
    id: "codex",
    label: "Codex MCP",
    logo: "codex",
    code: `codex mcp add hemant-agrawal --env PROFILE_URL=${PROFILE_URL} -- npx -y whoami-mcp`,
    note: "The same MCP server, for the Codex CLI.",
  },
];
