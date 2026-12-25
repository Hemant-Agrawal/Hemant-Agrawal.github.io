import type { Metadata } from "next";
import { Expertise } from "@/components/sections/Expertise";
import { Journey } from "@/components/sections/Journey";
import { ConnectCta } from "@/components/sections/KnowMore";
import { Recognition } from "@/components/sections/Recognition";

export const metadata: Metadata = {
  title: "Experience",
  description: "Hemant Agrawal's engineering experience: SDE 3 at KnackLabs (formerly CAW Studios), previously Fixcraft and Innostax, with an MCA from Chandigarh University.",
  alternates: { canonical: "/experience/" },
};

export default function ExperiencePage() {
  return <div className="pt-10"><Journey detailed /><Recognition /><Expertise /><ConnectCta /></div>;
}
