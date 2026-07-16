import { ArrowUpRight } from "lucide-react";
import { projects, type Project } from "@/data/content";
import Section from "./Section";
import Reveal from "./Reveal";

const categoryStyles: Record<Project["category"], string> = {
  AI: "bg-accent/15 text-accent",
  SaaS: "bg-foreground/10 text-foreground",
  Web: "bg-muted/15 text-muted",
};

export default function Projects() {
  return (
    <Section
      id="projects"
      eyebrow="Projects"
      title="Selected work"
      intro="Real, shipped products — from AI receptionists to multi-tenant SaaS platforms."
    >
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {projects.map((project, i) => (
          <Reveal key={project.name} delay={(i % 3) * 0.08} className="h-full">
            <article className="group flex h-full flex-col rounded-2xl border border-border bg-surface p-6 shadow-card transition-all hover:-translate-y-1.5 hover:border-accent/40 dark:shadow-card-dark">
              <div className="flex items-center justify-between">
                <span
                  className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${categoryStyles[project.category]}`}
                >
                  {project.category}
                </span>
              </div>

              <h3 className="mt-4 text-xl font-bold tracking-tight">{project.name}</h3>
              <p className="text-sm font-medium text-accent">{project.subtitle}</p>
              <p className="mt-3 flex-1 text-sm leading-relaxed text-muted">{project.description}</p>

              <ul className="mt-5 flex flex-wrap gap-1.5">
                {project.tech.map((t) => (
                  <li
                    key={t}
                    className="rounded-md border border-border bg-bg px-2 py-0.5 text-xs text-muted"
                  >
                    {t}
                  </li>
                ))}
              </ul>

              <div className="mt-5 flex flex-wrap gap-x-4 gap-y-1 border-t border-border pt-4">
                {project.links.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-sm font-semibold text-foreground transition-colors hover:text-accent"
                  >
                    {link.label}
                    <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </a>
                ))}
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
