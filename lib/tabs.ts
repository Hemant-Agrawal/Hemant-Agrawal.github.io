/** Navigation items. Each leads to a home page section; `page` is that section's full page, if it has one. */
export const TABS: { id: string; label: string; page?: string }[] = [
  { id: "home", label: "Home" },
  { id: "fde", label: "FDE" },
  { id: "work", label: "Work", page: "/projects" },
  { id: "expertise", label: "Expertise" },
  { id: "agent-lab", label: "Agent lab", page: "/ai-lab" },
  { id: "homelab", label: "Homelab", page: "/homelab" },
  { id: "journey", label: "Experience", page: "/experience" },
  { id: "contact", label: "Contact", page: "/contact" },
];
