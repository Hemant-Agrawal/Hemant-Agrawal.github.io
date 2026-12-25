import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PROJECTS } from "@/lib/content";
import { JsonLd } from "@/components/JsonLd";
import { pageMeta, projectSchema, summarise } from "@/lib/seo";
import { ConnectCta } from "@/components/sections/KnowMore";
import { Live } from "@/components/motion/Live";
import { ProjectLinks } from "@/components/sections/Projects";
import { Flow, ProjectVisual } from "@/components/sections/ProjectVisual";

type Params = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => PROJECTS.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const p = PROJECTS.find((x) => x.slug === slug);
  if (!p) return {};
  return pageMeta({ title: `${p.title} case study`, description: summarise(`${p.headline} ${p.solution}`), path: `/projects/${slug}/`, type: "article" });
}

export default async function CaseStudyPage({ params }: Params) {
  const { slug } = await params;
  const i = PROJECTS.findIndex((x) => x.slug === slug);
  if (i < 0) notFound();
  const p = PROJECTS[i];
  const next = PROJECTS[(i + 1) % PROJECTS.length];

  const sections = [
    { id: "problem", title: "The problem", body: p.problem },
    { id: "solution", title: "The solution", body: p.solution },
    { id: "architecture", title: "System architecture", body: p.architecture },
    { id: "ai", title: "AI integration", body: p.ai ?? p.aiNote ?? "None. This project did not need a model, so it does not use one." },
    { id: "stack", title: "Technologies used", body: null },
    { id: "outcome", title: "Final outcome", body: p.outcome },
  ];

  return (
    <article className="pt-28 lg:pt-36">
      <JsonLd data={projectSchema(p)} />
      <div className="wrap">
        <Link href="/projects" className="text-link">All projects</Link>
        <h1 className="rise mt-8 text-[clamp(2.6rem,7vw,5.5rem)]">{p.title}</h1>
        <p className="rise mt-6 max-w-[40ch] font-display text-[clamp(1.25rem,2.3vw,1.8rem)] leading-snug tracking-[-0.02em] text-soft">{p.headline}</p>
        <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-3">
          <span className="text-muted">{[p.kind, p.year?.toLowerCase()].filter(Boolean).join(", ")}</span>
          <ProjectLinks project={p} />
        </div>
        <div className="glass mt-12 rounded-[26px] p-3 sm:p-5"><ProjectVisual project={p} priority /></div>

        <div className="mt-20 grid gap-14 lg:grid-cols-[14rem_1fr] lg:gap-20">
          <nav aria-label="Case study" className="hidden self-start lg:sticky lg:top-28 lg:block">
            <ul className="grid gap-1 border-l border-line">
              {sections.map((s) => <li key={s.id}><a href={`#${s.id}`} className="-ml-px block border-l border-transparent py-1.5 pl-5 text-muted transition-colors hover:border-accent hover:text-text">{s.title}</a></li>)}
            </ul>
          </nav>
          <div className="grid gap-16">
            {sections.map((s) => (
              <section key={s.id} id={s.id}>
                <h2 className="text-[clamp(1.6rem,3vw,2.3rem)]">{s.title}</h2>
                {s.body && <p className="mt-4 max-w-[66ch] text-lg leading-[1.7] text-soft">{s.body}</p>}
                {s.id === "architecture" && p.image && <Live className="glass mt-8 rounded-panel p-5 sm:p-9"><Flow project={p} /></Live>}
                {s.id === "stack" && <ul className="mt-5 flex flex-wrap gap-2">{p.stack.map((t) => <li key={t} className="chip !px-4 !py-1.5 !text-[0.95rem]">{t}</li>)}</ul>}
              </section>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-24"><ConnectCta /></div>

      <Link href={`/projects/${next.slug}`} className="group block border-t border-line bg-surface/50 transition-colors hover:bg-surface">
        <span className="wrap block py-16">
          <span className="text-muted">Next case study</span>
          <span className="mt-2 block font-display text-[clamp(2rem,5vw,3.8rem)] font-semibold leading-tight tracking-[-0.035em] group-hover:underline group-hover:decoration-accent group-hover:decoration-2 group-hover:underline-offset-8">{next.title}</span>
        </span>
      </Link>
    </article>
  );
}
