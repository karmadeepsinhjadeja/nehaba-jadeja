"use client";

import { useRef, useState } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { site } from "@/content/site";

export function Preloader({ onDone }: { onDone: () => void }) {
  const root = useRef<HTMLDivElement>(null);
  const count = useRef<HTMLSpanElement>(null);
  const [gone, setGone] = useState(false);

  useGSAP(
    () => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        setGone(true);
        onDone();
        return;
      }
      const n = { v: 0 };
      gsap
        .timeline({ onComplete: () => setGone(true) })
        .to(n, {
          v: 100,
          duration: 1.5,
          ease: "power2.inOut",
          onUpdate: () => {
            if (count.current) count.current.textContent = String(Math.round(n.v));
          },
        })
        .to(".pre-line", { scaleX: 1, duration: 1.5, ease: "power2.inOut" }, 0)
        .to(".pre-path", { strokeDashoffset: 0, duration: 1.3, ease: "power1.inOut" }, 0.1)
        .call(onDone, undefined, "+=0.1")
        .to(root.current, { yPercent: -100, duration: 0.9, ease: "power4.inOut" });
    },
    { scope: root },
  );

  if (gone) return null;

  return (
    <div
      ref={root}
      aria-hidden
      className="fixed inset-0 z-[100] flex flex-col justify-between bg-ink p-5 text-paper md:p-10"
    >
      <p className="text-sm text-paper/60">
        {site.name}, portfolio 2026
      </p>
      <div className="mx-auto w-[min(70vw,520px)] text-pencil">
        <svg viewBox="0 0 520 120" fill="none" className="w-full overflow-visible">
          <path
            className="pre-path"
            pathLength={1}
            strokeDasharray={1}
            strokeDashoffset={1}
            d="M6 86C40 20 70 16 84 60c10 34 26 40 44 6 20-40 44-44 54-4 8 30 24 34 42 4 22-38 46-40 58 0 8 28 26 30 44 2 22-34 44-36 56 0 10 28 30 26 52-6 18-26 44-34 74-30"
            stroke="currentColor"
            strokeWidth="5"
            strokeLinecap="round"
          />
        </svg>
        <p className="hand mt-2 text-center text-3xl text-paper/80">sharpening pencils…</p>
      </div>
      <div className="flex items-end justify-between gap-6">
        <span style={{ transform: "scaleX(0)" }} className="pre-line mb-4 block h-px flex-1 origin-left bg-paper/40" />
        <span className="display text-[22vw] leading-[0.8] md:text-[12vw]">
          <span ref={count}>0</span>
          <span className="text-pencil">%</span>
        </span>
      </div>
    </div>
  );
}
