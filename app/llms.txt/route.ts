import { llmsIndex } from "@/lib/aiProfile";

export const dynamic = "force-static";

export const GET = () => new Response(llmsIndex(), { headers: { "Content-Type": "text/plain; charset=utf-8" } });
