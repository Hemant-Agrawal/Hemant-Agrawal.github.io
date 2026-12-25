import { skillMarkdown } from "@/lib/aiProfile";

export const dynamic = "force-static";

export const GET = () => new Response(skillMarkdown(), { headers: { "Content-Type": "text/markdown; charset=utf-8" } });
