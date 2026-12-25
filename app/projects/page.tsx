import { Projects } from "@/components/sections/Projects";
import { ConnectCta } from "@/components/sections/KnowMore";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "AI Agent & Automation Projects",
  description: "Case studies by Hemant Agrawal: WhatsApp automation with n8n, an MCP server on npm, an AI finance app and a self-hosted agent stack, with architecture and results.",
  path: "/projects/",
});

export default function ProjectsPage() {
  return <div className="pt-10"><Projects /><ConnectCta /></div>;
}
