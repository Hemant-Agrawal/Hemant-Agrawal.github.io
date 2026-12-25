import Link from "next/link";
import { ArrowUpRight, AudioLines, ChartCandlestick } from "lucide-react";
import { ARCHIVE, BUILDING, PROJECTS, type Project } from "@/lib/content";
import { Live } from "@/components/motion/Live";
import { SectionHeading } from "@/components/motion/SectionHeading";
import { Tilt } from "@/components/motion/Tilt";
import { GitHubIcon } from "@/components/BrandIcons";
import { KnowMore } from "./KnowMore";
import { ProjectVisual } from "./ProjectVisual";

const BUILD_ICON = { power: ChartCandlestick, voice: AudioLines } as Record<string, typeof AudioLines>;

export function ProjectLinks({ project }: { project: Project }) {
  return (
    <>
      {project.live && <a className="text-link inline-flex items-center gap-1.5" href={project.live.href} target="_blank" rel="noopener noreferrer">{project.live.label}<ArrowUpRight aria-hidden="true" className="size-4" /></a>}
      {project.source && <a className="text-link inline-flex items-center gap-2" href={project.source} target="_blank" rel="noopener noreferrer"><GitHubIcon className="size-4" />Source<span className="sr-only"> for {project.title}</span></a>}
      {!project.live && !project.source && <span className="text-muted">Private project</span>}
    </>
  );
}

function ProjectCard({ project, flip }: { project: Project; flip: boolean }) {
  const rows = [
    ["Problem", project.problem],
    ["Solution", project.solution],
    ...(project.ai ? [["AI capabilities", project.ai]] : [["Outcome", project.outcome]]),
  ];
  return (
    <Tilt max={2.4} className="glass rounded-[26px]">
      <article className="grid gap-8 p-4 sm:p-6 lg:grid-cols-[1.12fr_1fr] lg:gap-12">
        <div className={`self-stretch ${flip ? "lg:order-2" : ""}`}><ProjectVisual project={project} /></div>
        <div className="px-1 pb-3 lg:py-5">
          <p className="text-[0.95rem] text-muted">{[project.kind, project.year?.toLowerCase()].filter(Boolean).join(", ")}</p>
          <h3 className="mt-2 text-[clamp(1.8rem,3vw,2.5rem)]">{project.title}</h3>
          <p className="mt-3 text-lg text-[#c3c8d3]">{project.headline}</p>
          <dl className="mt-7 grid gap-5">
            {rows.map(([k, v]) => (
              <div key={k}><dt className="font-semibold">{k}</dt><dd className="mt-1 text-[0.97rem] text-muted">{v}</dd></div>
            ))}
          </dl>
          <ul className="mt-7 flex flex-wrap gap-1.5" aria-label="Technologies">{project.stack.map((t) => <li key={t} className="chip">{t}</li>)}</ul>
          <div className="relative z-10 mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
            <Link href={`/projects/${project.slug}`} className="btn btn-ghost">Know more<span className="sr-only"> about {project.title}</span></Link>
            <ProjectLinks project={project} />
          </div>
        </div>
      </article>
    </Tilt>
  );
}

function InProgress() {
  return (
    <ul className="grid gap-6 lg:grid-cols-2 lg:gap-8">
      {BUILDING.map((b) => {
        const Icon = BUILD_ICON[b.id];
        return (
          <li key={b.id} className="glass flex flex-col rounded-[26px] p-6 sm:p-9">
            <div className="flex items-center justify-between gap-4">
              <Icon aria-hidden="true" strokeWidth={1.5} className="size-10 text-[#a98bff]" />
              <span className="rounded-full border border-violet/60 px-3.5 py-1 text-[0.88rem] font-semibold text-[#c4b0ff]">In progress</span>
            </div>
            <h3 className="mt-7 text-[clamp(1.5rem,2.4vw,2rem)]">{b.title}</h3>
            <p className="mb-8 mt-3 max-w-[46ch] text-lg text-[#c3c8d3]">{b.note}</p>
            <Live className="mt-auto">
              <ol aria-label={`Planned flow for ${b.title}`} className="flex flex-col sm:flex-row sm:items-center">
                {b.flow.map((f, i) => (
                  <li key={f} className={`flex flex-col sm:flex-row sm:items-center ${i ? "sm:grow" : ""}`}>
                    {i > 0 && <span aria-hidden="true" className="wire wire-y ml-6 h-4 w-0.5 sm:hidden" />}
                    {i > 0 && <span aria-hidden="true" className="wire hidden h-0.5 min-w-4 grow sm:block" style={{ "--d": `${i * 0.5}s` } as React.CSSProperties} />}
                    <span className="rounded-xl border border-white/15 bg-ink/65 px-3.5 py-2.5 text-[0.92rem] font-semibold">{f}</span>
                  </li>
                ))}
              </ol>
            </Live>
          </li>
        );
      })}
    </ul>
  );
}

export function Projects({ all = false }: { all?: boolean }) {
  const list = all ? PROJECTS : PROJECTS.slice(0, 3);
  return (
    <section id="work" className="section-y">
      <div className="wrap">
        <SectionHeading as={all ? "h1" : "h2"} title="Real-World AI Engineering">
          <p>Automations and products I have shipped, and the AI agents I am building now. Each finished project has a case study covering the problem, the architecture and the outcome.</p>
        </SectionHeading>
        <div className="mt-14 grid gap-6 lg:gap-8">
          <ProjectCard project={list[0]} flip={false} />
          <InProgress />
          {list.slice(1).map((p, i) => <ProjectCard key={p.slug} project={p} flip={i % 2 === 0} />)}
        </div>
        {all ? (
          <div className="mt-20">
            <h2 className="text-3xl">Earlier work</h2>
            <ul className="mt-6 border-t border-line">
              {ARCHIVE.map((a) => (
                <li key={a.title} className="border-b border-line">
                  <a href={a.href} target="_blank" rel="noopener noreferrer" className="group grid gap-x-8 gap-y-1 py-5 sm:grid-cols-[13rem_1fr_auto]">
                    <span className="font-semibold group-hover:underline group-hover:decoration-cyan group-hover:underline-offset-4">{a.title}</span>
                    <span className="text-muted">{a.note}</span><span className="text-muted">{a.year}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ) : (
          <div className="mt-10"><KnowMore href="/projects" about="all my projects" /></div>
        )}
      </div>
    </section>
  );
}
