import type { Metadata } from "next";
import { Homelab } from "@/components/sections/Homelab";
import { ConnectCta } from "@/components/sections/KnowMore";

export const metadata: Metadata = {
  title: "Homelab",
  description: "Hemant Agrawal's self-hosted stack for prototyping AI agents: n8n, Claude, custom MCP servers, PostgreSQL, Redis, WireGuard and Grafana on Docker.",
  alternates: { canonical: "/homelab/" },
};

export default function HomelabPage() {
  return <div className="pt-10"><Homelab full /><ConnectCta /></div>;
}
