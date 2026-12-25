import {
  Bot, Braces, ChartNoAxesCombined, Cloud, Database, Globe, KeyRound, Library, MessagesSquare,
  MonitorSmartphone, Network, Plug, Search, Server, Sparkles, SquareTerminal, Workflow, type LucideIcon,
} from "lucide-react";

/** Reference designs. They explain how such systems fit together; nothing here executes. */

export type Agent = { id: string; name: string; icon: LucideIcon; desc: string; uses: string };

export const AGENTS: Agent[] = [
  { id: "research", name: "Research Agent", icon: Search, desc: "Breaks a question into searches, reads the sources and returns findings with citations.", uses: "Search, page reader" },
  { id: "coding", name: "Coding Agent", icon: SquareTerminal, desc: "Reads a codebase, proposes a change, runs the tests and hands back a diff to review.", uses: "Repository, test runner" },
  { id: "data", name: "Data Analysis Agent", icon: ChartNoAxesCombined, desc: "Turns a question into queries, checks the results and explains what the numbers mean.", uses: "Read-only SQL, charts" },
  { id: "browser", name: "Browser Agent", icon: Globe, desc: "Works through websites that have no API: navigates, fills in forms and extracts data.", uses: "Headless browser" },
  { id: "automation", name: "Automation Agent", icon: Workflow, desc: "Runs multi-step business processes and calls each service in the right order.", uses: "Webhooks, n8n" },
  { id: "support", name: "Customer Support Agent", icon: MessagesSquare, desc: "Classifies a message, drafts a reply from approved answers and escalates when unsure.", uses: "Inbox, ticketing" },
  { id: "knowledge", name: "Knowledge Retrieval Agent", icon: Library, desc: "Finds the relevant passages in internal documents so other agents answer from facts.", uses: "Document index" },
];

export const PIPELINE = {
  input: { name: "User Input", desc: "A request in plain language, along with who is asking and what they are allowed to do." },
  orchestrator: { name: "AI Orchestrator", desc: "Plans the work, picks the right agents, passes context between them and decides when the job is done." },
  tools: { name: "Tools & API Integrations", desc: "Typed tools, often exposed over MCP. Agents can only do what a tool allows." },
  execution: { name: "Execution", desc: "Approved actions run here with retries, timeouts and a log of every step." },
  result: { name: "Result", desc: "A checked answer or a finished action, with a trail showing how it was reached." },
};
export type PipelineId = keyof typeof PIPELINE;

/** Collaboration example: who is working at each step of one task. */
export const COLLAB = {
  task: "Why did sign-ups drop last week, and what should we do?",
  lanes: ["Orchestrator", "Data Analysis", "Knowledge Retrieval", "Coding", "Person"],
  steps: [
    { lane: 0, from: 0, to: 1, label: "Plan", note: "The orchestrator splits the question into three parts and assigns each one." },
    { lane: 1, from: 1, to: 3, label: "Query funnel", note: "The data agent compares each sign-up step with the week before and finds where people leave." },
    { lane: 2, from: 1, to: 2, label: "Find releases", note: "Meanwhile the knowledge agent looks up what shipped during the same week." },
    { lane: 0, from: 3, to: 4, label: "Compare", note: "The orchestrator lines up both answers and picks the likely cause." },
    { lane: 3, from: 4, to: 6, label: "Draft fix", note: "The coding agent reproduces the problem, writes a fix and runs the tests." },
    { lane: 4, from: 6, to: 7, label: "Approve", note: "A person reviews the evidence and the diff. Nothing ships without this step." },
    { lane: 0, from: 7, to: 8, label: "Report", note: "The orchestrator writes up the cause, the fix and what to watch next." },
  ],
  columns: 8,
};

export const WORKFLOWS = [
  {
    n: "01", title: "AI Research Automation",
    nodes: ["User Request", "Research Agent", "Data Collection", "LLM Analysis", "Structured Report"],
    body: "A request becomes a list of sub-questions. Sources are collected in parallel, and the model must return a fixed report format, so gaps show up as empty fields instead of confident prose.",
    tags: ["n8n", "Claude", "MCP", "Structured outputs"],
  },
  {
    n: "02", title: "Intelligent Customer Support",
    nodes: ["Incoming Message", "Classification Agent", "Knowledge Retrieval", "AI Response", "Human Approval"],
    body: "Each message is classified first, which decides what the model may look up. It drafts a reply from approved answers, and a person sends it.",
    tags: ["Webhooks", "Claude", "PostgreSQL", "Human in the loop"],
  },
  {
    n: "03", title: "AI Content Pipeline",
    nodes: ["Topic Input", "Research", "Content Generation", "Quality Review", "Publishing"],
    body: "Drafting and reviewing are separate model calls with separate instructions. A draft that fails review returns with notes, up to a set number of attempts.",
    tags: ["n8n", "OpenAI API", "Claude", "Scheduled jobs"],
  },
  {
    n: "04", title: "Business Process Automation",
    nodes: ["Trigger", "Data Processing", "AI Decision", "API Execution", "Notification"],
    body: "Ordinary code handles validation and calculations. The model only makes the judgement call, and its choice is limited to a known list of actions before any API is called.",
    tags: ["Webhooks", "Node.js", "Redis queue", "REST APIs"],
  },
];

export type LayerNode = { id: string; name: string; icon: LucideIcon; plate: number; x: number; y: number; desc: string; mine: string };

/** x and y run from 0 to 1 across each isometric plate; plate 0 is the top. */
export const LAYERS: LayerNode[] = [
  { id: "frontend", name: "Frontend Layer", icon: MonitorSmartphone, plate: 0, x: 0.5, y: 0.5, desc: "What people see. Streams model output as it arrives and shows when the system is unsure.", mine: "React, Next.js, Tailwind CSS" },
  { id: "api", name: "Backend API Layer", icon: Server, plate: 1, x: 0.28, y: 0.55, desc: "Owns business rules and validation. The browser never talks to a model directly.", mine: "Node.js, Express, Next.js routes" },
  { id: "auth", name: "Authentication Layer", icon: KeyRound, plate: 1, x: 0.75, y: 0.45, desc: "Decides who is asking and what they can reach. Agents inherit those same limits.", mine: "Auth.js, Google OAuth" },
  { id: "orchestration", name: "AI Orchestration Layer", icon: Network, plate: 2, x: 0.28, y: 0.55, desc: "Turns a request into steps, calls tools, handles retries and pauses for approval.", mine: "n8n, custom MCP servers" },
  { id: "llm", name: "LLM Provider Layer", icon: Sparkles, plate: 2, x: 0.75, y: 0.45, desc: "One gateway in front of every model, so keys, limits, logging and provider changes live in one place.", mine: "Claude, OpenAI API, Ollama" },
  { id: "vector", name: "Vector Database", icon: Braces, plate: 3, x: 0.2, y: 0.6, desc: "Finds passages by meaning so the model can answer from your own documents.", mine: "" },
  { id: "db", name: "Application Database", icon: Database, plate: 3, x: 0.5, y: 0.5, desc: "The source of truth for users, records and the history of every agent action.", mine: "PostgreSQL, MongoDB, Redis" },
  { id: "tools", name: "External Tools and APIs", icon: Plug, plate: 3, x: 0.8, y: 0.4, desc: "Email, payments, calendars and internal services, each wrapped in a narrow, typed tool.", mine: "Gmail API, Web Push, Telegram" },
  { id: "cloud", name: "Cloud Infrastructure", icon: Cloud, plate: 4, x: 0.5, y: 0.5, desc: "Builds, deploys, scales and watches everything above it.", mine: "Docker, Google Cloud, GitLab CI, Grafana" },
];

export const OrchestratorIcon = Bot;
