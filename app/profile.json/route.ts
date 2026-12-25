import { profileJson } from "@/lib/aiProfile";

export const dynamic = "force-static";

export const GET = () => Response.json(profileJson());
