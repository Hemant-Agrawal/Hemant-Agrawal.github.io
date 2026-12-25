import { Homelab } from "@/components/sections/Homelab";
import { ConnectCta } from "@/components/sections/KnowMore";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "AI Homelab: n8n, Claude & MCP on Docker",
  description: "Hemant Agrawal's self-hosted stack for prototyping AI agents: n8n, Claude, custom MCP servers, PostgreSQL, Redis, WireGuard and Grafana on Docker.",
  path: "/homelab/",
});

export default function HomelabPage() {
  return <div className="pt-10"><Homelab /><ConnectCta /></div>;
}
