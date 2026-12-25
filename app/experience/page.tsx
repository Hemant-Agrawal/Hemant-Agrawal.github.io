import { Expertise } from "@/components/sections/Expertise";
import { Fde } from "@/components/sections/Fde";
import { Journey } from "@/components/sections/Journey";
import { ConnectCta } from "@/components/sections/KnowMore";
import { Recognition } from "@/components/sections/Recognition";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Experience: SDE 3 & Forward Deployed Engineer",
  description: "Hemant Agrawal's experience: SDE 3 at KnackLabs (formerly CAW Studios), previously Fixcraft and Innostax. AI agents, automation, React, Next.js and Node.js.",
  path: "/experience/",
  type: "profile",
});

export default function ExperiencePage() {
  return <div className="pt-10"><Journey /><Recognition /><Fde /><Expertise /><ConnectCta /></div>;
}
