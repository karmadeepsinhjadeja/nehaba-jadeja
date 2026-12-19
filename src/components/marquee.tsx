"use client";

import { useRef } from "react";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";
import { disciplines } from "@/content/site";

// A band of disciplines that drifts sideways and speeds up with the scroll.
export function Marquee() {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const tween = gsap.to(".marquee-track", { xPercent: -50, duration: 28, ease: "none", repeat: -1 });
        const st = ScrollTrigger.create({
          onUpdate: (self) => {
            const boost = Math.min(Math.abs(self.getVelocity()) / 250, 6);
            gsap.to(tween, { timeScale: (self.direction < 0 ? -1 : 1) * (1 + boost), duration: 0.2, overwrite: true });
            gsap.to(tween, { timeScale: self.direction < 0 ? -1 : 1, duration: 1.2, delay: 0.2 });
          },
        });
        return () => st.kill();
      });
    },
    { scope: root },
  );

  const row = (hidden: boolean) => (
    <ul aria-hidden={hidden} className="flex shrink-0 items-center">
      {disciplines.map((d) => (
        <li key={d} className="flex items-center">
          <span className="display px-6 text-[clamp(2.2rem,6vw,5.5rem)] md:px-10">{d}</span>
          <svg aria-hidden viewBox="0 0 60 60" className="size-8 text-marker md:size-12">
            <path d="M30 4v52M8 14l44 32M52 14L8 46" stroke="currentColor" strokeWidth="5" strokeLinecap="round" fill="none" />
          </svg>
        </li>
      ))}
    </ul>
  );

  return (
    <div ref={root} className="overflow-hidden bg-pencil py-5 text-paper md:py-7">
      <div className="marquee-track flex w-max">
        {row(false)}
        {row(true)}
      </div>
    </div>
  );
}
