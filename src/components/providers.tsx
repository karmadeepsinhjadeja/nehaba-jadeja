"use client";

import { createContext, useCallback, useContext, useEffect, useRef, useState } from "react";
import Lenis from "lenis";
import { MotionConfig } from "motion/react";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import { Preloader } from "./preloader";
import { Cursor } from "./cursor";

type Site = { ready: boolean; lockScroll: (locked: boolean) => void };
const SiteContext = createContext<Site>({ ready: false, lockScroll: () => {} });
export const useSite = () => useContext(SiteContext);

export function Providers({ children }: { children: React.ReactNode }) {
  const [ready, setReady] = useState(false);
  const lenisRef = useRef<Lenis | null>(null);

  // Smooth scrolling, driven by the GSAP ticker so ScrollTrigger stays in sync.
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const lenis = new Lenis({ anchors: true, lerp: 0.1 });
    lenisRef.current = lenis;
    lenis.stop();
    lenis.on("scroll", ScrollTrigger.update);
    const raf = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(raf);
    gsap.ticker.lagSmoothing(0);
    return () => {
      gsap.ticker.remove(raf);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  useEffect(() => {
    if (!ready) return;
    lenisRef.current?.start();
    ScrollTrigger.refresh();
    document.fonts?.ready.then(() => ScrollTrigger.refresh());
  }, [ready]);

  const lockScroll = useCallback((locked: boolean) => {
    if (locked) lenisRef.current?.stop();
    else lenisRef.current?.start();
    document.documentElement.style.overflow = locked ? "hidden" : "";
  }, []);

  const done = useCallback(() => setReady(true), []);

  return (
    <SiteContext.Provider value={{ ready, lockScroll }}>
      <MotionConfig reducedMotion="user">
        <Preloader onDone={done} />
        <Cursor />
        {children}
      </MotionConfig>
    </SiteContext.Provider>
  );
}
