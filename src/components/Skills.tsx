import { skillGroups } from "@/data/content";
import Section from "./Section";
import Reveal from "./Reveal";

export default function Skills() {
  return (
    <Section
      id="skills"
      eyebrow="Skills"
      title="The stack I build with"
      intro="Backend-deep, full-stack capable, and fluent in modern AI/LLM tooling."
    >
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {skillGroups.map((group, i) => (
          <Reveal key={group.title} delay={(i % 3) * 0.08}>
            <div className="h-full rounded-2xl border border-border bg-surface p-6 transition-colors hover:border-accent/40">
              <div className="mb-4 flex items-center gap-3">
                <span className="inline-flex rounded-lg bg-accent/10 p-2 text-accent">
                  <group.icon className="h-5 w-5" />
                </span>
                <h3 className="text-base font-semibold">{group.title}</h3>
              </div>
              <ul className="flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <li
                    key={item}
                    className="rounded-full border border-border bg-bg px-3 py-1 text-sm text-muted"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
