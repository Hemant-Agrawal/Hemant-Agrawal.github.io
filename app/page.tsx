import { JsonLd } from "@/components/JsonLd";
import { Contact } from "@/components/sections/Contact";
import { Hero } from "@/components/sections/Hero";
import { HomeExperience } from "@/components/sections/HomeExperience";
import { HomeWork } from "@/components/sections/HomeWork";
import { HowIWork } from "@/components/sections/HowIWork";
import { PROFILE_SCHEMA, SITE_DESCRIPTION, pageMeta } from "@/lib/seo";
import { WhyMe } from "@/components/sections/WhyMe";
import { Services } from "@/components/sections/Services";

export const metadata = pageMeta({ description: SITE_DESCRIPTION, path: "/" });

/** Kept short on purpose. Detail belongs on the full pages. */
export default function HomePage() {
  return (
    <>
      <Hero />
      <WhyMe />
      <HomeWork />
      <Services />
      <HowIWork />
      <HomeExperience />
      <Contact />
      <JsonLd data={PROFILE_SCHEMA} />
    </>
  );
}
