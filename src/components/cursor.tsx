"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "@/lib/gsap";

// A pencil-blue dot that follows the pointer and grows into a label
// over any element with a `data-cursor="text"` attribute.
export function Cursor() {
  const dot = useRef<HTMLDivElement>(null);
  const [label, setLabel] = useState("");

  useEffect(() => {
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    const el = dot.current!;
    document.documentElement.classList.add("has-cursor");
    gsap.set(el, { xPercent: -50, yPercent: -50, opacity: 0 });
    const xTo = gsap.quickTo(el, "x", { duration: 0.35, ease: "power3" });
    const yTo = gsap.quickTo(el, "y", { duration: 0.35, ease: "power3" });
    const move = (e: MouseEvent) => {
      gsap.set(el, { opacity: 1 });
      xTo(e.clientX);
      yTo(e.clientY);
      const target = (e.target as Element | null)?.closest?.("[data-cursor]");
      setLabel(target?.getAttribute("data-cursor") ?? "");
    };
    const leave = () => gsap.set(el, { opacity: 0 });
    window.addEventListener("mousemove", move);
    document.addEventListener("mouseleave", leave);
    return () => {
      window.removeEventListener("mousemove", move);
      document.removeEventListener("mouseleave", leave);
      document.documentElement.classList.remove("has-cursor");
    };
  }, []);

  return (
    <div ref={dot} aria-hidden className="pointer-events-none fixed left-0 top-0 z-[90] opacity-0">
      <div
        className={`flex items-center justify-center rounded-full bg-pencil text-center text-sm font-semibold leading-none text-paper ring-1 ring-paper/70 transition-[width,height] duration-300 ease-out ${
          label ? "h-24 w-24" : "h-3.5 w-3.5"
        }`}
      >
        <span className={`transition-opacity duration-200 ${label ? "opacity-100 delay-100" : "opacity-0"}`}>
          {label}
        </span>
      </div>
    </div>
  );
}
