import { GraduationCap } from "lucide-react";
import { about } from "@/data/content";
import Section from "./Section";
import Reveal from "./Reveal";

export default function About() {
  return (
    <Section id="about" eyebrow="About" title="A senior engineer who ships real products">
      <div className="grid gap-12 lg:grid-cols-[1.3fr_1fr]">
        <Reveal>
          <p className="text-pretty text-lg leading-relaxed text-muted">{about.paragraph}</p>

          <div className="mt-8 flex items-start gap-3 rounded-2xl border border-border bg-surface p-5">
            <GraduationCap className="mt-0.5 h-5 w-5 shrink-0 text-accent" />
            <div>
              <p className="font-semibold">{about.education.degree}</p>
              <p className="text-sm text-muted">{about.education.school}</p>
              <p className="mt-1 text-sm text-muted">
                {about.education.period} · {about.education.languages}
              </p>
            </div>
          </div>
        </Reveal>

        <div className="grid gap-4 sm:grid-cols-1">
          {about.highlights.map((h, i) => (
            <Reveal key={h.title} delay={i * 0.1}>
              <div className="group h-full rounded-2xl border border-border bg-surface p-6 transition-all hover:-translate-y-1 hover:border-accent/40">
                <div className="inline-flex rounded-xl bg-accent/10 p-3 text-accent">
                  <h.icon className="h-6 w-6" />
                </div>
                <h3 className="mt-4 text-lg font-semibold">{h.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{h.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </Section>
  );
}
