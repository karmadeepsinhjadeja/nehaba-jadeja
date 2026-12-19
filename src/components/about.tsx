"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { animate, useInView } from "motion/react";
import { about, site } from "@/content/site";
import { Scribble } from "./scribble";

function Stat({ value, suffix, label }: { value: number; suffix: string; label: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-10% 0px" });

  useEffect(() => {
    if (!inView || !ref.current) return;
    const node = ref.current;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      node.textContent = String(value);
      return;
    }
    const controls = animate(0, value, {
      duration: 1.6,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (v) => (node.textContent = String(Math.round(v))),
    });
    return () => controls.stop();
  }, [inView, value]);

  return (
    <div className="border-t border-ink/20 pt-4">
      <p className="display text-[clamp(3.5rem,7vw,7rem)]">
        <span ref={ref}>{value}</span>
        <span className="text-pencil">{suffix}</span>
      </p>
      <p className="mt-1 text-graphite">{label}</p>
    </div>
  );
}

export function About() {
  return (
    <section id="about" className="px-5 py-24 md:px-10 md:py-40">
      <div className="grid gap-14 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-20">
        <div className="relative mx-auto w-full max-w-md lg:mx-0">
          <div className="relative aspect-[4/5] rotate-[-3deg] overflow-hidden rounded-[2rem] bg-ink">
            {site.portrait ? (
              <Image src={site.portrait} alt={`Portrait of ${site.name}`} fill sizes="(min-width: 1024px) 40vw, 90vw" className="object-cover" />
            ) : (
              <div className="flex h-full flex-col items-center justify-center text-paper">
                <span className="display text-[9rem] text-transparent [-webkit-text-stroke:2px_var(--color-paper)]">{site.initials}</span>
                <span className="hand text-3xl text-marker">photo goes here</span>
              </div>
            )}
          </div>
          <Scribble variant="squiggle" className="absolute -left-6 top-10 h-48 w-8 md:-left-10" />
          <Scribble variant="squiggle" delay={0.2} className="absolute -right-5 bottom-6 h-56 w-8 md:-right-9" />
          <Scribble variant="star" delay={0.4} strokeWidth={4} className="absolute -right-4 -top-6 size-14" />
          <p aria-hidden className="hand absolute -bottom-10 left-6 rotate-[-4deg] text-4xl text-pencil">
            that&apos;s me, hi!
          </p>
        </div>

        <div>
          <h2 className="display max-w-[12ch] text-[clamp(3rem,7.4vw,8.5rem)]">{about.heading}</h2>
          <div className="mt-10 max-w-[58ch] space-y-5 text-lg md:text-xl md:leading-relaxed">
            {about.paragraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
          <div className="mt-14 grid gap-8 sm:grid-cols-3">
            {about.stats.map((s) => (
              <Stat key={s.label} {...s} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
