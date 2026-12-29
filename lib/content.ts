/**
 * Every fact on the site lives here, so it can be checked in one place.
 * Sources: the résumé PDF, the previous portfolio and the public repos.
 * Only add a tool or an outcome you can point at.
 */

export const SITE_URL = "https://hemant-agrawal.github.io";

export const PROFILE = {
  name: "Hemant Agrawal",
  role: "Software Development Engineer 3",
  /** KnackLabs traded as CAW Studios (Chimps At Work Studios) before. Source: knacklabs.ai/about */
  employer: "KnackLabs",
  email: "ha.hemantagrawal@gmail.com",
  linkedin: "https://www.linkedin.com/in/hemant-ag",
  github: "https://github.com/Hemant-Agrawal",
  whatsapp: "https://wa.me/918755988217",
  phone: "+918755988217",
  phoneLabel: "+91 87559 88217",
  /** Confirmed by me, December 2026. */
  availability: "Open to freelance projects and full-time roles",
  resume: "/assets/Hemant-Agrawal-Resume.pdf",
};

/** Given to me personally. Source: my LinkedIn profile. */
export const RECOGNITION = [
  { title: "Emerging Leader", detail: "KnackLabs (formerly CAW Studios), Q2 2026" },
  { title: "Individual Contributor of the Month", detail: "Fixcraft, July 2022, for React Native work that took the app to its app store release" },
];

export const CERTIFICATE = {
  title: "Generative AI Masterminds",
  by: "Outskill, February 2025",
  href: "https://learners.outskill.com/certificate/ede0bd0d-f101-4465-a79d-59adaf9ac7a2",
};

/** Recognition belongs to the company, not to me. Source: knacklabs.ai/newsroom */
export const KNACKLABS = {
  site: "https://www.knacklabs.ai",
  newsroom: "https://www.knacklabs.ai/newsroom",
  playbook: "https://www.knacklabs.ai/event/the-fde-playbook-how-to-build-and-grow-your-fde-team",
  recognition: [
    { title: "Best Firm for Forward Deployed Engineers", by: "Certified by AIM, 2026" },
    { title: "OpenAI Select Partner", by: "OpenAI Partner Network, 2026" },
    { title: "Claude Certified Services Partner", by: "Anthropic partner programme" },
    { title: "Sarvam Launch Partner", by: "Sarvam Circle, 2026" },
  ],
};

/** What people can hire me for. Each title is also a topic in the contact form. */
export const SERVICES = [
  { id: "agents", title: "Build an AI agent", body: "An agent that does a real job with your tools and data, and asks a person before anything risky." },
  { id: "automation", title: "Automate a workflow", body: "WhatsApp, email, forms and spreadsheets connected with n8n, so your team stops copying data by hand." },
  { id: "product", title: "Build a product", body: "A web app from first idea to production: interface, API, database, AI and deployment." },
  { id: "hire", title: "Hire me for a role", body: "An engineer who works next to your users and owns the outcome, from architecture to release." },
];

export const TOPICS = SERVICES.map((s) => s.title);

/** One-line version of STAGES for the home page. */
export const STEPS = [
  { title: "Understand", body: "Sit with the people who do the work and find what is worth fixing." },
  { title: "Design", body: "Pick the simplest shape that works: an app, a workflow or an agent." },
  { title: "Build", body: "Get a working version in your hands early, then improve it with you." },
  { title: "Stay", body: "Ship it, watch it in real use and keep going until it sticks." },
];

export const STAGES = [
  {
    n: "01",
    title: "Understand the Problem",
    body: "Start with the people who do the work. Understand the business requirements and find where automation or AI will make a real difference.",
  },
  {
    n: "02",
    title: "Architect the Solution",
    body: "Choose the right shape for the problem: a system of record, a workflow or an agent. Then design the APIs, data and AI around it.",
  },
  {
    n: "03",
    title: "Build & Integrate",
    body: "Get a working version in front of people early, then develop the frontend, backend, AI integrations and agent orchestration.",
  },
  {
    n: "04",
    title: "Deploy & Optimize",
    body: "Ship to production, watch how it performs with real users and keep improving it until it is part of the daily work.",
  },
];

export type Domain = {
  id: "fullstack" | "llm" | "agents" | "automation" | "backend" | "frontend";
  title: string;
  skills: string[];
  proof: string;
};

export const DOMAINS: Domain[] = [
  {
    id: "fullstack",
    title: "Full-Stack Engineering",
    skills: ["React.js", "Next.js", "TypeScript", "JavaScript", "Node.js", "Express.js", "Python", "Django", "REST APIs", "PostgreSQL", "MongoDB", "Redis", "Authentication", "Cloud Deployment"],
    proof: "Used at KnackLabs, Fixcraft and Innostax since 2020",
  },
  {
    id: "llm",
    title: "AI & LLM Engineering",
    skills: ["LLM Integration", "Claude / Anthropic API", "OpenAI API", "Gemini", "OpenAI Codex", "Claude Code", "Local models with Ollama", "Prompt Engineering", "Structured Outputs", "Tool Calling", "AI Application Development"],
    proof: "Used in the homelab Claude gateway, and in the first prototype of RicheButler",
  },
  {
    id: "agents",
    title: "AI Agents & Multi-Agent Systems",
    skills: ["Agent Orchestration", "Multi-Step Agent Workflows", "Model Context Protocol (MCP)", "Custom MCP Servers", "Tool Calling", "Human-in-the-Loop Systems", "LangChain", "LangGraph"],
    proof: "Used in a client's back office assistant, in RicheButler and in whoami-mcp on npm. Recently learned: LangChain and LangGraph",
  },
  {
    id: "automation",
    title: "AI Automation & Workflows",
    skills: ["n8n", "Workflow Orchestration", "Webhook Integration", "API Automation", "WhatsApp Automation", "Meta API", "Email Automation", "Data Extraction", "Scheduled Jobs"],
    proof: "Used in WhatsApp patient onboarding and the homelab n8n flows",
  },
  {
    id: "backend",
    title: "Backend & System Architecture",
    skills: ["API Architecture", "Database Design", "Authentication Systems", "Background Jobs", "Queue Systems", "Docker", "Microservice Workflows", "GitLab CI", "GitHub Actions", "Google Cloud", "Nginx", "Grafana & Prometheus"],
    proof: "Used in client CI/CD on Google Cloud and the homelab",
  },
  {
    id: "frontend",
    title: "Frontend & Product Engineering",
    skills: ["Responsive UI", "Tailwind CSS", "Component Architecture", "Design Systems", "Storybook", "Progressive Web Apps", "Interactive Dashboards", "Framer Motion", "Three.js", "React Three Fiber", "Playwright", "Jest & RTL"],
    proof: "Used in B2B SaaS modules, and on this page",
  },
];

export type Project = {
  slug: string;
  title: string;
  kind: string;
  /** Left out when there is no confirmed date. */
  year?: string;
  headline: string;
  image?: { src: string; alt: string };
  flow: { name: string; note: string }[];
  problem: string;
  solution: string;
  architecture: string;
  ai: string | null;
  /** Replaces the default case-study text when ai is null. */
  aiNote?: string;
  stack: string[];
  outcome: string;
  live?: { href: string; label: string };
  source?: string;
};

export const PROJECTS: Project[] = [
  {
    slug: "travel-back-office-assistant",
    title: "Travel back office assistant",
    kind: "KnackLabs client project",
    headline: "Staff ask in a chat, and the assistant fills in the long forms.",
    flow: [
      { name: "Booking staff", note: "Ask in plain words" },
      { name: "AI assistant", note: "Chat inside the back office" },
      { name: "MCP tools", note: "Connect it to the system" },
      { name: "Back office", note: "Forms and details filled in" },
    ],
    problem:
      "In this client's market, hotel booking depends on people: someone who listens to the traveller, suggests a hotel and books it. That takes most of the company's investment, and the staff doing it also lose time to long forms in the back office.",
    solution:
      "An AI assistant chat inside the back office the team already uses. Staff say what they need, and the assistant helps fill in the long forms and booking details. I started the project and took it forward with teammates.",
    architecture:
      "The assistant chat sits inside the existing back office. The Model Context Protocol (MCP) gives it a defined set of tools for working with that system, instead of a separate app that staff would have to copy data into.",
    ai: "A language model turns a plain request into the details a form needs, and works with the back office through MCP tools. A voice agent that talks to guests and handles hotel bookings is being built for the same client. I started that one too.",
    stack: ["MCP", "AI assistant", "Tool calling"],
    outcome: "Staff do the same back office work faster and more precisely, because the assistant handles the long forms. The aim is to help more travellers without growing the team at the same rate. The code belongs to the client, so it is private.",
  },
  {
    slug: "whatsapp-patient-onboarding",
    title: "WhatsApp patient onboarding",
    kind: "Client automation for Dt. Sweta Agrawal",
    headline: "New patients share their details in a chat, not on a form.",
    flow: [
      { name: "Patient", note: "Messages on WhatsApp" },
      { name: "Meta API", note: "Receives and replies" },
      { name: "n8n workflow", note: "Asks for each detail" },
      { name: "Patient record", note: "Complete and consistent" },
      { name: "Diet plan", note: "Based on that record" },
    ],
    problem:
      "Before a diet plan can be written, a dietitian needs the same set of details from every patient. Collecting them by hand and keeping the records up to date took time away from the actual planning.",
    solution:
      "A simple WhatsApp automation, customised for the practice, that onboards each patient by asking for the required details and saving them in one place. Dt. Sweta Agrawal is my cousin.",
    architecture:
      "The Meta API connects WhatsApp to an n8n workflow. The workflow guides the patient through onboarding, collects the required details and organises them into a record used to prepare the diet plan.",
    ai: null,
    aiNote: "This is an automation-first project. Its value comes from collecting complete, structured information, which gives each diet plan a more accurate starting point.",
    stack: ["n8n", "Meta API", "WhatsApp"],
    outcome: "Patient details arrive complete and in one place instead of being collected by hand. Less time goes into keeping records, and each diet plan starts from what the patient shared.",
  },
  {
    slug: "whoami-mcp",
    title: "whoami-mcp",
    kind: "MCP server and npm package",
    year: "2026",
    headline: "A professional profile any AI client can query as tools.",
    flow: [
      { name: "Profile JSON", note: "File or URL" },
      { name: "Typed tools", note: "Validated with Zod" },
      { name: "Transport", note: "stdio or HTTP" },
      { name: "MCP client", note: "Claude, Cursor, VS Code" },
    ],
    problem:
      "Ask an AI assistant about a person and it guesses. A résumé is written for people to read, so a model has no structured, reliable way to look up someone's roles, projects or skills.",
    solution:
      "A Model Context Protocol server that exposes one profile file as five tools: profile, experience, projects, skills and education. Any MCP client can call them and answer from real data.",
    architecture:
      "One tool registry sits behind three entry points: a library to build on, a local stdio server for desktop clients, and a stateless Streamable HTTP server that ships with Docker. The profile loads from a local path or a URL.",
    ai: "An optional ask tool answers free-form questions grounded in the profile. It speaks the OpenAI-compatible chat API, so the model behind it can be hosted or local. It stays off until a provider is configured, and the data tools work without it.",
    stack: ["TypeScript", "Node.js", "MCP SDK", "Zod", "Docker"],
    outcome: "Published on npm under the MIT licence, with setup guides for Cursor, Claude Desktop, Claude Code, VS Code and Windsurf.",
    live: { href: "https://www.npmjs.com/package/whoami-mcp", label: "View on npm" },
    source: "https://github.com/Hemant-Agrawal/whoami-mcp",
  },
  {
    slug: "riche-butler",
    title: "RicheButler",
    kind: "Self-hosted, open source money manager",
    year: "2026",
    headline: "A family's money in one place, on their own server.",
    image: { src: "/projects/riche-butler.webp", alt: "RicheButler net worth page, filled with made-up amounts" },
    flow: [
      { name: "Statements", note: "CSV, Excel or PDF" },
      { name: "Your browser", note: "Opens files, keeps passwords" },
      { name: "Your server", note: "NestJS and PostgreSQL" },
      { name: "AI assistant", note: "Connects over MCP" },
      { name: "You approve", note: "Before bigger changes" },
    ],
    problem:
      "A family's money in India is spread over bank accounts, cards, mutual funds, shares, provident funds, gold and loans. Seeing it together usually means typing everything into a spreadsheet, or giving a company access to all of it.",
    solution:
      "A money manager that people run on their own server. It brings spending, bills, budgets, investments and loans into one net worth, with shared spaces for family and private ones for yourself. It never moves money and never logs in to a bank. It began as FinanceTracker, a Next.js and MongoDB prototype, which I replaced with a new build in December 2026.",
    architecture:
      "A React app and a NestJS server share one set of TypeScript types. PostgreSQL itself refuses a transaction whose two sides do not add up to zero. Statements are opened in the browser, so PDFs and their passwords never reach the server. Card details are encrypted one by one, and backups are encrypted before they are saved. It ships as a Docker image, and a release is refused when a scan finds a known serious vulnerability that has a fix.",
    ai: "An assistant such as Claude connects through a built-in MCP server and sees only the spaces you choose. You decide whether it may only look, ask before every change, or do small things directly. Deletions, changed amounts, bulk entries and anything in a shared space always wait for a person, and an assistant can never approve its own request. Cards, logins and settings are out of its reach.",
    stack: ["TypeScript", "React", "NestJS", "PostgreSQL", "Drizzle ORM", "MCP SDK", "Docker", "Tailwind CSS", "Vitest", "GitHub Actions"],
    outcome: "Version 0.2.0 is public under the AGPL-3.0 licence, with a website, searchable documentation and an install guide that an AI agent can follow. It is still an early version: some imports have not been tried with many real statements yet.",
    live: { href: "https://hemant-agrawal.github.io/RicheButler/", label: "Open website" },
    source: "https://github.com/Hemant-Agrawal/RicheButler",
  },
  {
    slug: "homelab-agent-stack",
    title: "Homelab agent stack",
    kind: "Self-hosted agent platform",
    year: "Ongoing",
    headline: "My own infrastructure for running Claude, MCP tools and n8n.",
    flow: [
      { name: "Trigger", note: "Webhook or schedule" },
      { name: "n8n", note: "Orchestration" },
      { name: "Claude gateway", note: "Auth, limits, retries" },
      { name: "MCP servers", note: "Files, data, APIs" },
      { name: "Result", note: "Logged and monitored" },
    ],
    problem:
      "Agent demos are easy. Running agents day after day raises harder questions about access, secrets, retries, cost and knowing what happened when something fails.",
    solution:
      "A self-hosted stack of Docker containers where I prototype agent workflows under realistic conditions, including inbox triage, a daily digest and pull request review.",
    architecture:
      "Nginx Proxy Manager terminates TLS and admin tools are reachable only through WireGuard. Portainer manages the containers. Postgres stores application and workflow state, Redis handles caching and the agent queue, and Prometheus with Grafana covers monitoring.",
    ai: "n8n chains Claude calls, custom MCP tools, webhooks and human approval steps. A thin gateway in front of the Anthropic API adds authentication, logging, rate limits, retries and streaming in one place.",
    stack: ["Claude", "MCP", "n8n", "Docker", "PostgreSQL", "Redis", "WireGuard", "Grafana"],
    outcome: "A private environment of a dozen containers that I use and extend. It is not public, so there is no demo link.",
  },
  {
    slug: "notification-platform",
    title: "Notification Bot Platform",
    kind: "Automation service",
    year: "2024",
    headline: "One service for reminders across push, WhatsApp and Telegram.",
    flow: [
      { name: "Reminder", note: "Schedule or event" },
      { name: "Node.js service", note: "Modular channels" },
      { name: "Channel adapter", note: "Chosen per message" },
      { name: "Delivery", note: "Push, WhatsApp, Telegram" },
    ],
    problem: "Daily reminders and updates were being sent by hand, across several apps, with no shared place to manage them.",
    solution: "A modular notification platform with a channel for each destination and a dedicated web app that receives push alerts.",
    architecture: "A Dockerised Node.js service routes each message to a channel module. The companion frontend is a Progressive Web App that subscribes to Web Push.",
    ai: null,
    stack: ["Node.js", "Docker", "Web Push", "WhatsApp", "Telegram", "PWA"],
    outcome: "Automated 60% of daily reminders and updates. The code is private.",
  },
  {
    slug: "wisher",
    title: "Wisher",
    kind: "Full-stack web app",
    year: "2025",
    headline: "A personal Diwali greeting page in two steps.",
    image: { src: "/projects/wisher.webp", alt: "Wisher message picker for creating a Diwali greeting" },
    flow: [
      { name: "Pick a message", note: "11 presets or your own" },
      { name: "Pick a theme", note: "6 themes" },
      { name: "Supabase", note: "Data and image storage" },
      { name: "Share", note: "Link, image, WhatsApp" },
    ],
    problem: "Festival greetings are mostly forwarded images. Making something personal usually means opening a design tool.",
    solution: "A two-step form that turns a name, a message and an optional photo into a themed, animated page with its own link.",
    architecture: "A Next.js app writes each wish to Supabase Postgres and stores photos in a Supabase bucket, both behind row-level security policies. Each wish has its own dynamic route.",
    ai: null,
    stack: ["Next.js", "TypeScript", "Supabase", "Tailwind CSS", "anime.js"],
    outcome: "Live on Vercel with public source.",
    live: { href: "https://wisher-rose.vercel.app", label: "Open live demo" },
    source: "https://github.com/Hemant-Agrawal/wisher",
  },
  {
    slug: "this-portfolio",
    title: "This portfolio",
    kind: "Interactive 3D site",
    year: "2026",
    headline: "The site you are on, exported as static files.",
    image: { src: "/projects/portfolio.webp", alt: "The hero of this portfolio with its 3D intelligence core" },
    flow: [
      { name: "Next.js", note: "Static export" },
      { name: "React Three Fiber", note: "Loaded on demand" },
      { name: "GitHub Actions", note: "Build on push" },
      { name: "GitHub Pages", note: "Hosting" },
    ],
    problem: "A list of technologies says little about how someone builds. A portfolio can show it directly.",
    solution: "A site whose diagrams, 3D scenes and terminal explain how I approach AI systems, while the text stays readable without any of them.",
    architecture: "Next.js App Router pages are exported to static HTML. The 3D scenes load after the text, pause when off screen and respect the reduced motion setting.",
    ai: "The chat assistant connects to a separate backend that streams answers built from my profile data.",
    stack: ["Next.js", "TypeScript", "Three.js", "React Three Fiber", "GSAP", "Framer Motion", "Tailwind CSS"],
    outcome: "Live on GitHub Pages with public source.",
    live: { href: SITE_URL, label: "Open live site" },
    source: "https://github.com/Hemant-Agrawal/Hemant-Agrawal.github.io",
  },
];

/** Work in progress. No outcomes until there are some. Clients are described, not named, until they agree. */
export const BUILDING = [
  {
    id: "power",
    title: "Power trading analysis agents",
    client: "Freelance client project",
    note: "Agents that scrape power trading information from the web and automate the analysis, including a battery index analyzer.",
    flow: ["Web sources", "Scraping agents", "Automated analysis"],
  },
  {
    id: "voice",
    title: "Hotel booking voice agent",
    client: "KnackLabs client project, for a travel company",
    note: "Booking a hotel often takes a person who listens, suggests and books. This agent is being built to hold that conversation, so one team can help many more guests. I started it and am taking it forward with teammates.",
    flow: ["Listens", "Suggests a hotel", "Books it"],
  },
];

export const ARCHIVE = [
  { title: "3D portfolio v0", note: "The first version of this site, built with React, Three.js and GSAP", year: "2023", href: "https://github.com/Hemant-Agrawal/Hemant-Agrawal.github.io/tree/archive/v0" },
  { title: "Chat-e-Bot", note: "A Django chatbot for placement questions, using pattern matching and NLTK", year: "2020", href: "https://github.com/Hemant-Agrawal/Chat-e-Bot" },
  { title: "Space Invasion", note: "An arcade shooter in Python and Pygame", year: "2023", href: "https://github.com/Hemant-Agrawal/Space-Invasion" },
];

export type Milestone = {
  when: string;
  title: string;
  org: string;
  kind: "work" | "education" | "milestone" | "award";
  summary: string;
  points?: string[];
};

export const JOURNEY: Milestone[] = [
  {
    when: "Now",
    title: "Building AI agents for clients",
    org: "KnackLabs and freelance",
    kind: "milestone",
    summary: "Learned LangChain and LangGraph. Started an MCP-connected AI assistant for a travel client's back office, now in use and taken forward with teammates. Currently building a hotel booking voice agent for the same KnackLabs client, and power trading analysis agents for a freelance client.",
  },
  {
    when: "Dec 2026",
    title: "Released RicheButler 0.2.0",
    org: "Open source",
    kind: "milestone",
    summary: "Rebuilt my FinanceTracker prototype as a self-hosted money manager for India, with an MCP server that lets AI assistants help while a person approves the bigger changes.",
  },
  {
    when: "Q2 2026",
    title: "Recognised as an Emerging Leader",
    org: "KnackLabs (formerly CAW Studios)",
    kind: "award",
    summary: "Company recognition for the second quarter of 2026.",
  },
  {
    when: "Jan 2026 to now",
    title: "Software Development Engineer 3",
    org: "KnackLabs (formerly CAW Studios), Hyderabad",
    kind: "work",
    summary: "Promoted to lead larger modules, drive design decisions and mentor junior engineers. Now working mostly in a forward deployed role.",
    points: [
      "Own modules end to end, from architecture through release.",
      "Drive technical design decisions and review proposals across the team.",
      "Mentor junior engineers as they grow into the codebase.",
    ],
  },
  {
    when: "2026",
    title: "Published whoami-mcp",
    org: "Open source",
    kind: "milestone",
    summary: "Released an MCP server on npm that lets AI clients query a professional profile as tools.",
  },
  {
    when: "May 2023 to Jan 2026",
    title: "Software Development Engineer 2",
    org: "KnackLabs (formerly CAW Studios), Hyderabad",
    kind: "work",
    summary: "Led the frontend of three core B2B SaaS modules.",
    points: [
      "Improved UI performance by 45% with route-based code splitting, ISR and image optimisation.",
      "Moved legacy React flows to Next.js server components and cut bundle size by 30%.",
      "Rolled out Playwright and React Testing Library suites with CI integration.",
      "Helped build a shared component library used across several micro-frontends.",
    ],
  },
  {
    when: "2021 to 2023",
    title: "Master of Computer Applications",
    org: "Chandigarh University",
    kind: "education",
    summary: "Completed alongside full-time engineering work.",
  },
  {
    when: "May 2022 to May 2023",
    title: "Frontend Developer",
    org: "Fixcraft, Gurugram",
    kind: "work",
    summary: "Moved three major React applications to Next.js and set up their delivery pipeline.",
    points: [
      "Reduced load times by up to 1.5 seconds through caching, compression and asset trimming.",
      "Set up GitLab Runner on Google Cloud for CI/CD across several web projects.",
      "Added service workers to ship a Progressive Web App.",
      "Improved a React Native app and delivered its app store version. Named Individual Contributor of the Month in July 2022.",
    ],
  },
  {
    when: "May 2021 to May 2022",
    title: "Software Development Engineer",
    org: "Innostax Software Labs, Gurugram",
    kind: "work",
    summary: "Promoted from associate. Worked across UI, services and internal tools.",
    points: [
      "Built customer-facing dashboards that helped onboard four enterprise clients.",
      "Added a chatroom with video using Twilio Programmable Video and Messaging.",
      "Migrated a React and Bootstrap app to Next.js and Tailwind CSS.",
      "Built an admin portal with Django Admin and endpoints with Node.js and Express.",
      "Raised UI test coverage to 85% with Jest and React Testing Library.",
    ],
  },
  {
    when: "Nov 2020 to May 2021",
    title: "Associate Software Engineer",
    org: "Innostax Software Labs, Gurugram",
    kind: "work",
    summary: "First engineering role: responsive React interfaces, Express endpoints and automated tests.",
  },
  {
    when: "2018 to 2021",
    title: "Bachelor of Computer Applications",
    org: "GLA University, Mathura",
    kind: "education",
    summary: "Formal grounding in computer science.",
  },
];

export const HOMELAB = [
  { group: "Agents", note: "Where the reasoning happens", items: [
    { name: "n8n", desc: "Chains Claude calls, MCP tools, webhooks, schedules and human approval steps." },
    { name: "MCP servers", desc: "Small, typed servers that give Claude access to data, files, search and internal APIs." },
    { name: "Claude gateway", desc: "Sits in front of the Anthropic API and adds auth, logging, rate limits, retries and streaming." },
  ]},
  { group: "Data", note: "Kept boring on purpose", items: [
    { name: "PostgreSQL", desc: "Stores application data and n8n state." },
    { name: "Redis", desc: "Handles caching and the agent queue." },
  ]},
  { group: "Access", note: "Nothing sensitive faces the internet", items: [
    { name: "WireGuard", desc: "Admin tools are reachable only through the VPN." },
    { name: "Nginx Proxy Manager", desc: "Reverse proxy with automatic TLS, internal subdomains and access lists." },
    { name: "Vaultwarden", desc: "Self-hosted secrets." },
  ]},
  { group: "Operations", note: "How I know it works", items: [
    { name: "Portainer", desc: "Manages container health, logs, stacks and volumes." },
    { name: "Grafana and Prometheus", desc: "Dashboards for container health, agent latency and LLM cost." },
    { name: "Watchtower", desc: "Pulls image updates on a schedule." },
  ]},
];
