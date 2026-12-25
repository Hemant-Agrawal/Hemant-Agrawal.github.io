import type { Metadata } from "next";
import { Contact } from "@/components/sections/Contact";

export const metadata: Metadata = {
  title: "Contact",
  description: "Start a conversation with Hemant Agrawal about a role, a product or an AI system you want to build.",
  alternates: { canonical: "/contact/" },
};

export default function ContactPage() {
  return <div className="pt-6"><Contact as="h1" /></div>;
}
