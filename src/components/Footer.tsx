import { Github, Linkedin, Mail } from "lucide-react";
import { contact, nav, site } from "@/data/content";

export default function Footer() {
  const year = 2026;

  return (
    <footer className="border-t border-border">
      <div className="container-px flex flex-col items-center justify-between gap-6 py-10 sm:flex-row">
        <div className="text-center sm:text-left">
          <a href="#home" className="text-lg font-bold tracking-tight">
            {site.name}
            <span className="text-accent">.</span>
          </a>
          <p className="mt-1 text-sm text-muted">© {year} {site.name}. Built with care.</p>
        </div>

        <nav aria-label="Footer" className="flex flex-wrap justify-center gap-x-5 gap-y-2">
          {nav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm text-muted transition-colors hover:text-accent"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={`mailto:${contact.email}`}
            aria-label="Email"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border bg-surface text-muted transition-colors hover:border-accent/50 hover:text-accent"
          >
            <Mail className="h-[18px] w-[18px]" />
          </a>
          <a
            href={contact.linkedin.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border bg-surface text-muted transition-colors hover:border-accent/50 hover:text-accent"
          >
            <Linkedin className="h-[18px] w-[18px]" />
          </a>
          <a
            href="https://github.com/qasim"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border bg-surface text-muted transition-colors hover:border-accent/50 hover:text-accent"
          >
            <Github className="h-[18px] w-[18px]" />
          </a>
        </div>
      </div>
    </footer>
  );
}
