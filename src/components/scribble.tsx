"use client";

import { motion } from "motion/react";
import { cn } from "@/lib/utils";

// Hand-drawn pencil marks. Each one draws itself in, either when it scrolls
// into view or when `play` flips to true.
const marks = {
  circle: {
    box: "0 0 300 100",
    paths: [
      "M34 30C70 10 150 4 214 10c50 5 80 22 78 44-3 26-70 40-150 38C70 90 12 78 8 54 5 34 40 16 110 10c40-3 80-2 110 4",
    ],
  },
  underline: {
    box: "0 0 300 24",
    paths: ["M4 14C50 6 96 18 150 10s100-4 146 4", "M40 20c50-5 120-6 190-2"],
  },
  arrow: {
    box: "0 0 100 80",
    paths: ["M6 8c14 34 40 52 82 54", "M68 46l22 16-20 14"],
  },
  star: {
    box: "0 0 60 60",
    paths: ["M30 4v52", "M8 14l44 32", "M52 14L8 46"],
  },
  squiggle: {
    box: "0 0 40 200",
    paths: ["M20 4C4 24 36 40 20 60S4 96 20 116s16 36 0 56c-6 8-6 16 0 24"],
  },
  spark: {
    box: "0 0 60 60",
    paths: ["M10 30L2 28", "M16 14l-6-8", "M32 8l1-7", "M46 15l6-6"],
  },
} as const;

export function Scribble({
  variant,
  className,
  play,
  delay = 0,
  strokeWidth = 3,
}: {
  variant: keyof typeof marks;
  className?: string;
  play?: boolean;
  delay?: number;
  strokeWidth?: number;
}) {
  const mark = marks[variant];
  const controlled = play !== undefined;
  return (
    <svg
      aria-hidden
      viewBox={mark.box}
      fill="none"
      preserveAspectRatio="none"
      className={cn("pointer-events-none overflow-visible text-pencil", className)}
    >
      {mark.paths.map((d, i) => (
        <motion.path
          key={d}
          d={d}
          stroke="currentColor"
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeLinejoin="round"
          vectorEffect="non-scaling-stroke"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={controlled ? (play ? { pathLength: 1, opacity: 1 } : undefined) : undefined}
          whileInView={controlled ? undefined : { pathLength: 1, opacity: 1 }}
          viewport={{ once: true, margin: "-15% 0px" }}
          transition={{
            pathLength: { duration: 0.7, delay: delay + i * 0.25, ease: "easeInOut" },
            opacity: { duration: 0.01, delay: delay + i * 0.25 },
          }}
        />
      ))}
    </svg>
  );
}
