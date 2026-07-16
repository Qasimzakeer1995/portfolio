"use client";

import { useEffect, useRef, useState } from "react";
import { useInView, useReducedMotion } from "framer-motion";
import { stats, type Stat } from "@/data/content";

function CountUp({ value, suffix }: { value: number; suffix: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.5 });
  const reduce = useReducedMotion();
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!inView) return;
    if (reduce) {
      setDisplay(value);
      return;
    }
    const duration = 1400;
    let raf = 0;
    let start: number | null = null;

    const tick = (now: number) => {
      if (start === null) start = now;
      const progress = Math.min((now - start) / duration, 1);
      // easeOutExpo for a snappy, decelerating count.
      const eased = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
      setDisplay(Math.round(eased * value));
      if (progress < 1) raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, value, reduce]);

  return (
    <span ref={ref}>
      {display}
      {suffix}
    </span>
  );
}

function StatCard({ stat }: { stat: Stat }) {
  return (
    <div className="rounded-2xl border border-border bg-surface p-6 text-center shadow-card transition-colors dark:shadow-card-dark sm:p-8">
      <div className="text-4xl font-extrabold tracking-tight text-accent sm:text-5xl">
        {stat.text ? stat.text : <CountUp value={stat.value} suffix={stat.suffix} />}
      </div>
      <div className="mt-2 text-sm font-medium text-muted sm:text-base">{stat.label}</div>
    </div>
  );
}

export default function Stats() {
  return (
    <section aria-label="Key metrics" className="container-px relative z-10 -mt-6 pb-6 sm:-mt-10 sm:pb-8">
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {stats.map((stat) => (
          <StatCard key={stat.label} stat={stat} />
        ))}
      </div>
    </section>
  );
}
