import { Contact } from "@/components/sections/Contact";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Contact: Hire an AI & Full-Stack Engineer",
  description: "Leave your email to talk with Hemant Agrawal about an AI agent, a workflow to automate, a product to build or an engineering role. Replies within 48 hours.",
  path: "/contact/",
});

export default function ContactPage() {
  return <div className="pt-6"><Contact as="h1" /></div>;
}
