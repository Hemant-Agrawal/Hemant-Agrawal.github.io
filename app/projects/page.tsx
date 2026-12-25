import type { Metadata } from "next";
import { Projects } from "@/components/sections/Projects";
import { ConnectCta } from "@/components/sections/KnowMore";

export const metadata: Metadata = {
  title: "Projects",
  description: "Case studies by Hemant Agrawal: an MCP server on npm, an AI-assisted finance app, a self-hosted agent stack, automation services and web apps.",
  alternates: { canonical: "/projects/" },
};

export default function ProjectsPage() {
  return <div className="pt-10"><Projects all /><ConnectCta /></div>;
}
