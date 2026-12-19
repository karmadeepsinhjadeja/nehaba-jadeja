"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { manifesto } from "@/content/site";
import { Scribble } from "./scribble";

// The statement lights up word by word as you scroll through it.
export function Manifesto() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo(
          ".word",
          { opacity: 0.14 },
          {
            opacity: 1,
            stagger: 0.08,
            ease: "none",
            scrollTrigger: { trigger: root.current, start: "top 70%", end: "bottom 65%", scrub: 0.4 },
          },
        );
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} className="relative bg-ink px-5 py-28 text-paper md:px-10 md:py-48">
      <p className="display mx-auto max-w-[19ch] text-[clamp(2.2rem,6.4vw,7.5rem)] leading-[0.95]">
        <span className="sr-only">{manifesto}</span>
        <span aria-hidden>
          {manifesto.split(" ").map((w, i) => (
            <span key={i} className="word inline-block whitespace-pre">
              {w}{" "}
            </span>
          ))}
        </span>
      </p>
      <div aria-hidden className="mx-auto mt-10 flex max-w-[min(100%,72rem)] items-center justify-end gap-3 text-marker">
        <Scribble variant="spark" className="size-10 text-marker" />
        <span className="hand rotate-[-3deg] text-4xl md:text-5xl">that&apos;s the whole pitch.</span>
      </div>
    </section>
  );
}
