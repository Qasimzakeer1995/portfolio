"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Mail } from "lucide-react";
import { site } from "@/data/content";
import HeroBackground from "./HeroBackground";

export default function Hero() {
  const reduce = useReducedMotion();

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 },
  };

  return (
    <section id="home" className="relative isolate overflow-hidden">
      {/* Animated background: optional image + floating gradient orbs + grid. */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        {/* Optional background photo with a readable dark/light overlay. */}
        {site.heroImage && (
          <>
            <div
              className="absolute inset-0 bg-cover bg-center"
              style={{ backgroundImage: `url(${site.heroImage})` }}
            />
            <div className="absolute inset-0 bg-bg/80 dark:bg-bg/85" />
          </>
        )}

        {/* Floating gradient orbs — GPU-friendly transform/opacity animation. */}
        <div
          className={`absolute left-1/2 top-[-12%] h-[55rem] w-[55rem] -translate-x-1/2 rounded-full bg-accent/50 blur-[110px] ${
            reduce ? "" : "animate-gradient-pan"
          }`}
        />
        <div
          className={`absolute -left-[10%] top-[8%] h-[36rem] w-[36rem] rounded-full bg-accent/45 blur-[100px] ${
            reduce ? "" : "animate-float-slow"
          }`}
        />
        <div
          className={`absolute -right-[10%] top-[24%] h-[40rem] w-[40rem] rounded-full bg-sky-500/40 blur-[110px] ${
            reduce ? "" : "animate-float-medium"
          }`}
        />
        <div
          className={`absolute bottom-[-12%] left-[18%] h-[32rem] w-[32rem] rounded-full bg-violet-500/35 blur-[100px] ${
            reduce ? "" : "animate-pulse-soft"
          }`}
        />

        {/* Animated neural-network constellation (on-theme tech/AI backdrop). */}
        <div
          className="absolute inset-0 opacity-60"
          style={{
            maskImage: "radial-gradient(ellipse 75% 70% at 50% 35%, #000 30%, transparent 100%)",
            WebkitMaskImage:
              "radial-gradient(ellipse 75% 70% at 50% 35%, #000 30%, transparent 100%)",
          }}
        >
          <HeroBackground />
        </div>

        {/* Fine grid, faded out toward the edges. */}
        <div
          className="absolute inset-0 opacity-[0.2] dark:opacity-[0.12]"
          style={{
            backgroundImage:
              "linear-gradient(to right, rgb(var(--border)) 1px, transparent 1px), linear-gradient(to bottom, rgb(var(--border)) 1px, transparent 1px)",
            backgroundSize: "56px 56px",
            maskImage: "radial-gradient(ellipse 80% 60% at 50% 0%, #000 40%, transparent 100%)",
            WebkitMaskImage:
              "radial-gradient(ellipse 80% 60% at 50% 0%, #000 40%, transparent 100%)",
          }}
        />

        {/* Bottom fade so the hero blends into the page. */}
        <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-b from-transparent to-bg" />
      </div>

      <div className="container-px flex min-h-[88vh] flex-col justify-center py-28">
        <motion.div
          initial={reduce ? false : "hidden"}
          animate="show"
          transition={{ staggerChildren: 0.12, delayChildren: 0.05 }}
          className="max-w-3xl"
        >
          <motion.div variants={item} transition={{ duration: 0.6 }}>
            <span className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-3 py-1 text-sm text-muted">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
              </span>
              {site.availability}
            </span>
          </motion.div>

          <motion.h1
            variants={item}
            transition={{ duration: 0.6 }}
            className="mt-6 text-balance text-5xl font-extrabold leading-[1.05] tracking-tight sm:text-6xl lg:text-7xl"
          >
            {site.name}
          </motion.h1>

          <motion.p
            variants={item}
            transition={{ duration: 0.6 }}
            className="mt-4 text-balance text-xl font-semibold text-accent sm:text-2xl"
          >
            {site.role}
          </motion.p>

          <motion.p
            variants={item}
            transition={{ duration: 0.6 }}
            className="mt-5 max-w-2xl text-pretty text-lg text-muted"
          >
            {site.tagline}
          </motion.p>

          <motion.div
            variants={item}
            transition={{ duration: 0.6 }}
            className="mt-9 flex flex-wrap items-center gap-3"
          >
            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 text-base font-semibold text-accent-fg transition-transform hover:-translate-y-0.5"
            >
              View Projects
              <ArrowRight className="h-4 w-4" />
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-6 py-3 text-base font-semibold text-foreground transition-colors hover:border-accent/50 hover:text-accent"
            >
              <Mail className="h-4 w-4" />
              Get in Touch
            </a>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
