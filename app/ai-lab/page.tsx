import { AgentLab } from "@/components/sections/AgentLab";
import { Architecture } from "@/components/sections/Architecture";
import { Automation } from "@/components/sections/Automation";
import { Workspace } from "@/components/sections/Workspace";
import { ConnectCta } from "@/components/sections/KnowMore";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "AI Agent Architecture Lab",
  description: "How Hemant Agrawal designs AI agents, multi-agent workflows and automation: interactive reference architectures with clear explanations.",
  path: "/ai-lab/",
});

export default function AiLabPage() {
  return <div className="pt-10"><AgentLab /><Automation /><Architecture /><Workspace /><ConnectCta /></div>;
}
