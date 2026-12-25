import type { Metadata } from "next";
import { AgentLab } from "@/components/sections/AgentLab";
import { AiProfile } from "@/components/sections/AiProfile";
import { Automation } from "@/components/sections/Automation";
import { Contact } from "@/components/sections/Contact";
import { Expertise } from "@/components/sections/Expertise";
import { Fde } from "@/components/sections/Fde";
import { Hero } from "@/components/sections/Hero";
import { Homelab } from "@/components/sections/Homelab";
import { Journey } from "@/components/sections/Journey";
import { Projects } from "@/components/sections/Projects";
import { Recognition } from "@/components/sections/Recognition";
import { TechBubbles } from "@/components/sections/TechBubbles";
import { Workspace } from "@/components/sections/Workspace";

export const metadata: Metadata = { alternates: { canonical: "/" } };

export default function HomePage() {
  return (
    <>
      <Hero />
      <TechBubbles />
      <Recognition />
      <Fde />
      <Projects />
      <Expertise />
      <AgentLab />
      <Automation />
      <Homelab />
      <Journey />
      <AiProfile />
      <Workspace />
      <Contact />
    </>
  );
}
