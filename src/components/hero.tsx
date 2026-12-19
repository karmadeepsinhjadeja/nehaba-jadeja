"use client";

import { useState } from "react";
import { motion } from "motion/react";
import { ArrowDown } from "lucide-react";
import { site } from "@/content/site";
import { useSite } from "./providers";
import { Scribble } from "./scribble";

const ease = [0.16, 1, 0.3, 1] as const;

// One headline line that slides up from behind a mask once the preloader lifts.
function Line({ children, index, className = "" }: { children: React.ReactNode; index: number; className?: string }) {
  const { ready } = useSite();
  const [done, setDone] = useState(false);
  return (
    <span className={`block py-[0.04em] ${done ? "" : "overflow-hidden"} ${className}`}>
      <motion.span
        className="block"
        initial={{ y: "115%" }}
        animate={ready ? { y: 0 } : undefined}
        transition={{ duration: 1.1, delay: 0.15 + index * 0.1, ease }}
        onAnimationComplete={() => setDone(true)}
      >
        {children}
      </motion.span>
    </span>
  );
}

// The little artwork capsules that sit inside the headline.
function Pill({ children, delay, className = "" }: { children: React.ReactNode; delay: number; className?: string }) {
  const { ready } = useSite();
  return (
    <motion.span
      aria-hidden
      className={`relative mx-[0.08em] inline-block h-[0.7em] overflow-hidden rounded-full align-[-0.01em] ${className}`}
      initial={{ width: 0 }}
      animate={ready ? { width: "1.55em" } : undefined}
      transition={{ duration: 1, delay, ease }}
    >
      <span className="absolute inset-y-0 left-0 block w-[1.55em]">{children}</span>
    </motion.span>
  );
}

export function Hero() {
  const { ready } = useSite();
  return (
    <section id="top" className="relative flex min-h-svh flex-col justify-between px-5 pb-8 pt-28 md:px-10 md:pb-10 md:pt-36">
      <motion.div
        className="flex flex-wrap items-center justify-between gap-x-8 gap-y-2 text-[0.95rem] text-graphite"
        initial={{ opacity: 0 }}
        animate={ready ? { opacity: 1 } : undefined}
        transition={{ duration: 0.8, delay: 0.9 }}
      >
        <p>
          {site.name}, {site.role}
        </p>
        <p className="flex items-center gap-2 text-ink">
          <span className="relative flex size-2.5">
            <span className="absolute inset-0 animate-ping rounded-full bg-pencil opacity-60 motion-reduce:hidden" />
            <span className="relative size-2.5 rounded-full bg-pencil" />
          </span>
          {site.availability}
        </p>
      </motion.div>

      <div className="relative mt-16 md:mt-10">
        <h1 className="display text-[clamp(2.9rem,11.4vw,14.5rem)]">
          <Line index={0}>
            I design
            <Pill delay={0.9} className="bg-pencil">
              <svg viewBox="0 0 155 70" className="h-full w-full">
                <rect width="155" height="70" fill="#2a45ff" />
                <rect x="18" y="14" width="52" height="8" rx="4" fill="#eceee8" />
                <rect x="18" y="30" width="78" height="26" rx="8" fill="#101319" />
                <circle cx="122" cy="35" r="17" fill="#dfff4f" />
              </svg>
            </Pill>
            screens
          </Line>
          <Line index={1} className="md:pl-[0.9em]">
            <Pill delay={1.05} className="bg-marker">
              <svg viewBox="0 0 155 70" className="h-full w-full">
                <rect width="155" height="70" fill="#dfff4f" />
                <circle cx="46" cy="38" r="26" fill="#ff5fa2" />
                <path d="M78 58L110 10l32 48z" fill="#101319" />
              </svg>
            </Pill>
            &amp; brands
          </Line>
          <Line index={2}>
            people{" "}
            <span className="relative inline-block text-pencil">
              remember
              <Scribble
                variant="circle"
                play={ready}
                delay={1.5}
                strokeWidth={4}
                className="absolute -inset-x-[0.14em] -inset-y-[0.1em] h-[1.2em] w-[calc(100%+0.28em)] text-ink"
              />
            </span>
          </Line>
        </h1>

        <motion.div
          aria-hidden
          className="absolute right-[2%] top-[-3.2rem] hidden rotate-[-6deg] items-end gap-2 text-pencil md:flex lg:right-[10%]"
          initial={{ opacity: 0 }}
          animate={ready ? { opacity: 1 } : undefined}
          transition={{ delay: 2 }}
        >
          <span className="hand text-[2.6rem]">pixels &amp; paper, both!</span>
          <Scribble variant="arrow" play={ready} delay={2.1} className="h-14 w-16 translate-y-10 rotate-90" />
        </motion.div>
      </div>

      <motion.div
        className="mt-12 flex items-end justify-between gap-8"
        initial={{ opacity: 0, y: 16 }}
        animate={ready ? { opacity: 1, y: 0 } : undefined}
        transition={{ duration: 0.9, delay: 1.1, ease }}
      >
        <p className="max-w-[34ch] text-lg leading-snug md:text-xl">
          I&apos;m a designer based in {site.location}. I make apps and websites feel simple, and logos,
          posters and packaging feel like someone cared.
        </p>
        <a href="#work" className="group hidden shrink-0 items-center gap-3 font-medium sm:flex">
          See the work
          <span className="flex size-12 items-center justify-center rounded-full border border-ink transition-colors duration-200 group-hover:bg-ink group-hover:text-paper">
            <ArrowDown aria-hidden className="size-5" />
          </span>
        </a>
      </motion.div>
    </section>
  );
}
