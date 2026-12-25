/** Navigation items. Each leads to a home page section; `pages` are the full pages that belong to it. */
export const TABS: { id: string; label: string; pages?: string[] }[] = [
  { id: "home", label: "Home" },
  { id: "work", label: "Work", pages: ["/projects", "/ai-lab", "/homelab"] },
  { id: "services", label: "What I do" },
  { id: "fde", label: "How I work" },
  { id: "journey", label: "Experience", pages: ["/experience"] },
  { id: "contact", label: "Contact", pages: ["/contact"] },
];
