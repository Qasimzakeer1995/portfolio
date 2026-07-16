import { Linkedin, Mail, MapPin, Phone } from "lucide-react";
import { contact } from "@/data/content";
import Section from "./Section";
import Reveal from "./Reveal";

export default function Contact() {
  const methods = [
    { icon: Mail, label: "Email", value: contact.email, href: `mailto:${contact.email}`, external: false },
    { icon: Phone, label: "Phone", value: contact.phone.display, href: contact.phone.href, external: false },
    {
      icon: Linkedin,
      label: "LinkedIn",
      value: contact.linkedin.display,
      href: contact.linkedin.href,
      external: true,
    },
  ];

  return (
    <Section id="contact" eyebrow="Contact" title={contact.heading} intro={contact.blurb}>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {methods.map((m, i) => (
          <Reveal key={m.label} delay={i * 0.08} className="h-full">
            <a
              href={m.href}
              target={m.external ? "_blank" : undefined}
              rel={m.external ? "noopener noreferrer" : undefined}
              className="group flex h-full items-center gap-4 rounded-2xl border border-border bg-surface p-5 transition-all hover:-translate-y-1 hover:border-accent/40"
            >
              <span className="inline-flex rounded-xl bg-accent/10 p-3 text-accent">
                <m.icon className="h-5 w-5" />
              </span>
              <span className="min-w-0">
                <span className="block text-sm text-muted">{m.label}</span>
                <span className="block truncate font-medium group-hover:text-accent">{m.value}</span>
              </span>
            </a>
          </Reveal>
        ))}

        <Reveal delay={0.24} className="h-full">
          <div className="flex h-full items-center gap-4 rounded-2xl border border-border bg-surface p-5">
            <span className="inline-flex rounded-xl bg-accent/10 p-3 text-accent">
              <MapPin className="h-5 w-5" />
            </span>
            <span className="min-w-0">
              <span className="block text-sm text-muted">Location</span>
              <span className="block font-medium">{contact.location}</span>
            </span>
          </div>
        </Reveal>
      </div>

      <Reveal delay={0.1}>
        <div className="mt-8">
          <a
            href={`mailto:${contact.email}`}
            className="inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 text-base font-semibold text-accent-fg transition-transform hover:-translate-y-0.5"
          >
            <Mail className="h-4 w-4" />
            Email me
          </a>
        </div>
      </Reveal>
    </Section>
  );
}
