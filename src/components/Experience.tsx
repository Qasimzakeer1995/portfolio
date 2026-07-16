import { MapPin } from "lucide-react";
import { experience } from "@/data/content";
import Section from "./Section";
import Reveal from "./Reveal";

export default function Experience() {
  return (
    <Section
      id="experience"
      eyebrow="Experience"
      title="7+ years building for production"
      intro="A track record across product companies — backend architecture, payments, and AI."
    >
      <ol className="relative ml-3 border-l border-border">
        {experience.map((job, i) => (
          <li key={`${job.company}-${job.period}`} className="relative pb-12 pl-8 last:pb-0">
            <Reveal delay={Math.min(i * 0.05, 0.2)}>
              {/* Timeline node */}
              <span
                className={`absolute -left-[7px] top-1.5 h-3.5 w-3.5 rounded-full border-2 border-bg ${
                  job.current ? "bg-accent" : "bg-muted"
                }`}
                aria-hidden
              />
              <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                <h3 className="text-lg font-semibold">{job.role}</h3>
                <span className="text-sm font-medium text-muted">{job.period}</span>
              </div>
              <div className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-1 text-sm">
                <span className="font-medium text-accent">{job.company}</span>
                <span className="inline-flex items-center gap-1 text-muted">
                  <MapPin className="h-3.5 w-3.5" />
                  {job.location}
                </span>
                {job.current && (
                  <span className="rounded-full bg-accent/10 px-2 py-0.5 text-xs font-semibold text-accent">
                    Current
                  </span>
                )}
              </div>
              <ul className="mt-4 space-y-2">
                {job.bullets.map((bullet, b) => (
                  <li key={b} className="flex gap-3 text-sm leading-relaxed text-muted">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent/60" aria-hidden />
                    {bullet}
                  </li>
                ))}
              </ul>
            </Reveal>
          </li>
        ))}
      </ol>
    </Section>
  );
}
