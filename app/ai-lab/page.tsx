import type { Metadata } from "next";
import { AgentLab } from "@/components/sections/AgentLab";
import { Architecture } from "@/components/sections/Architecture";
import { Automation } from "@/components/sections/Automation";
import { ConnectCta } from "@/components/sections/KnowMore";

export const metadata: Metadata = {
  title: "AI agent lab",
  description: "How Hemant Agrawal designs AI agents, multi-agent workflows and automation: interactive reference architectures with clear explanations.",
  alternates: { canonical: "/ai-lab/" },
};

export default function AiLabPage() {
  return <div className="pt-10"><AgentLab full /><Automation /><Architecture /><ConnectCta /></div>;
}
