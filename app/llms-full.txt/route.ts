import { profileMarkdown } from "@/lib/aiProfile";

export const dynamic = "force-static";

export const GET = () => new Response(profileMarkdown(), { headers: { "Content-Type": "text/plain; charset=utf-8" } });
