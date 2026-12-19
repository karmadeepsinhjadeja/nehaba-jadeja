"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import type { Project } from "@/content/site";
import { Cover } from "./covers";
import { Scribble } from "./scribble";
import { useSite } from "./providers";

const ease = [0.16, 1, 0.3, 1] as const;

// Picks ink or paper text so a label stays readable on any swatch colour.
function textOn(hex: string) {
  const n = parseInt(hex.slice(1), 16);
  const lum = (0.299 * (n >> 16) + 0.587 * ((n >> 8) & 255) + 0.114 * (n & 255)) / 255;
  return lum > 0.55 ? "#101319" : "#eceee8";
}

export function ProjectView({ project: p, next }: { project: Project; next: Project }) {
  const { ready } = useSite();
  const facts = [
    { label: "Client", value: p.client },
    { label: "My role", value: p.role },
    { label: "Timeline", value: `${p.timeline}, ${p.year}` },
    { label: "Tools", value: p.tools.join(", ") },
  ];

  return (
    <article>
      {/* Title */}
      <header className="px-5 pt-28 md:px-10 md:pt-36">
        <motion.div initial={{ opacity: 0 }} animate={ready ? { opacity: 1 } : undefined} transition={{ duration: 0.8, delay: 0.7 }}>
          <Link href="/#work" className="group inline-flex items-center gap-2 font-medium">
            <ArrowLeft aria-hidden className="size-5 transition-transform duration-200 group-hover:-translate-x-1" />
            All work
          </Link>
        </motion.div>

        <div className="mt-8 flex flex-wrap items-end justify-between gap-x-10 gap-y-4">
          <h1 className="display overflow-hidden py-[0.04em] text-[clamp(4.5rem,19vw,22rem)]">
            <motion.span className="block" initial={{ y: "115%" }} animate={ready ? { y: 0 } : undefined} transition={{ duration: 1.1, delay: 0.15, ease }}>
              {p.title}
            </motion.span>
          </h1>
          <motion.p
            className="max-w-[26ch] pb-3 text-xl leading-snug md:pb-8 md:text-2xl"
            initial={{ opacity: 0, y: 16 }}
            animate={ready ? { opacity: 1, y: 0 } : undefined}
            transition={{ duration: 0.9, delay: 0.6, ease }}
          >
            {p.kind}. {p.blurb}
          </motion.p>
        </div>
      </header>

      {/* Cover */}
      <div className="mt-10 px-5 md:mt-14 md:px-10">
        <motion.div
          className="relative aspect-[4/3] overflow-hidden rounded-[1.75rem] bg-ink md:aspect-[16/8]"
          initial={{ clipPath: "inset(0 0 100% 0 round 1.75rem)" }}
          animate={ready ? { clipPath: "inset(0 0 0% 0 round 1.75rem)" } : undefined}
          transition={{ duration: 1.2, delay: 0.5, ease: [0.76, 0, 0.24, 1] }}
        >
          <Cover name={p.cover} />
        </motion.div>
      </div>

      {/* Facts */}
      <dl className="grid gap-x-10 gap-y-6 px-5 py-12 sm:grid-cols-2 md:px-10 md:py-16 lg:grid-cols-4">
        {facts.map((f) => (
          <div key={f.label} className="border-t border-ink/20 pt-4">
            <dt className="text-graphite">{f.label}</dt>
            <dd className="mt-1 text-xl font-semibold">{f.value}</dd>
          </div>
        ))}
      </dl>

      {/* Brief and problem */}
      <section className="grid gap-14 px-5 pb-24 pt-10 md:px-10 md:pb-40 md:pt-20 lg:grid-cols-2 lg:gap-20">
        <div>
          <h2 className="display text-[clamp(2.4rem,5vw,5rem)]">The brief</h2>
          <p className="mt-6 max-w-[40ch] text-2xl leading-snug md:text-3xl md:leading-snug">{p.brief}</p>
        </div>
        <div>
          <h2 className="display text-[clamp(2.4rem,5vw,5rem)]">
            The{" "}
            <span className="relative inline-block">
              problem
              <Scribble variant="underline" strokeWidth={4} className="absolute -bottom-[0.14em] left-0 h-[0.22em] w-full" />
            </span>
          </h2>
          <p className="mt-6 max-w-[40ch] text-2xl leading-snug md:text-3xl md:leading-snug">{p.problem}</p>
        </div>
      </section>

      {/* Process: a real sequence, so the steps are numbered */}
      <section className="bg-ink px-5 py-24 text-paper md:px-10 md:py-40">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <h2 className="display text-[clamp(3rem,9vw,10rem)]">How it went</h2>
          <p className="hand rotate-[-3deg] text-4xl text-marker md:text-5xl">{p.note}</p>
        </div>
        <ol className="mt-14 border-t border-paper/20 md:mt-20">
          {p.process.map((step, i) => (
            <li key={step.title} className="grid gap-x-10 gap-y-3 border-b border-paper/20 py-7 md:grid-cols-[5rem_minmax(0,2fr)_minmax(0,3fr)] md:items-baseline md:py-9">
              <span className="display text-3xl text-marker md:text-4xl">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="display text-[clamp(2rem,4.4vw,4.5rem)]">{step.title}</h3>
              <p className="max-w-[48ch] text-lg text-paper/80 md:text-xl">{step.body}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* Design details */}
      <section className="px-5 py-24 md:px-10 md:py-40">
        <h2 className="display text-[clamp(3rem,9vw,10rem)]">The details</h2>
        <div className="mt-14 grid gap-5 md:mt-20 lg:grid-cols-2">
          <figure className="overflow-hidden rounded-[1.75rem]">
            <ul className="grid h-full min-h-[22rem] grid-cols-2">
              {p.palette.map((c) => (
                <li key={c.hex} className="flex flex-col justify-end p-5 md:p-7" style={{ background: c.hex, color: textOn(c.hex) }}>
                  <span className="text-xl font-semibold">{c.name}</span>
                  <span className="uppercase opacity-70">{c.hex}</span>
                </li>
              ))}
            </ul>
            <figcaption className="sr-only">Colour palette</figcaption>
          </figure>

          <figure className="flex min-h-[22rem] flex-col justify-between rounded-[1.75rem] border border-ink/20 p-6 md:p-8">
            <p aria-hidden className="display text-[clamp(7rem,17vw,15rem)] normal-case leading-[0.8]">
              Aa<span className="text-pencil">1</span>
            </p>
            <figcaption>
              <span className="block text-xl font-semibold">{p.typeface.name}</span>
              <span className="text-graphite">{p.typeface.note}</span>
            </figcaption>
          </figure>

          <figure className="relative aspect-[16/9] overflow-hidden rounded-[1.75rem] bg-ink lg:col-span-2 lg:aspect-[16/6]">
            <div className="absolute inset-0 origin-[35%_45%] scale-[2.1]">
              <Cover name={p.cover} />
            </div>
            <figcaption className="sr-only">Close-up of the {p.title} design</figcaption>
          </figure>
        </div>
      </section>

      {/* Results */}
      <section className="px-5 pb-24 md:px-10 md:pb-40">
        <div className="flex flex-wrap items-end gap-x-8 gap-y-2">
          <h2 className="display text-[clamp(3rem,9vw,10rem)]">What changed</h2>
          <Scribble variant="star" strokeWidth={4} className="mb-[1.2vw] size-12 md:size-20" />
        </div>
        <dl className="mt-14 grid gap-10 md:mt-20 md:grid-cols-3">
          {p.results.map((r) => (
            <div key={r.label} className="border-t border-ink/20 pt-5">
              <dd className="display text-[clamp(4rem,9vw,9rem)] text-pencil">{r.value}</dd>
              <dt className="mt-2 max-w-[24ch] text-xl">{r.label}</dt>
            </div>
          ))}
        </dl>
      </section>

      {/* Next project */}
      <Link
        href={`/work/${next.slug}`}
        data-cursor="Next"
        className="group relative block overflow-hidden bg-marker px-5 py-16 text-ink md:px-10 md:py-24"
      >
        <p className="text-xl font-semibold">Next project</p>
        <p className="mt-2 flex items-center justify-between gap-6">
          <span className="display text-[clamp(4rem,16vw,18rem)] transition-transform duration-500 ease-out group-hover:translate-x-[0.12em]">
            {next.title}
          </span>
          <ArrowRight aria-hidden strokeWidth={1.5} className="size-16 shrink-0 transition-transform duration-500 ease-out group-hover:translate-x-3 md:size-32" />
        </p>
        <p className="mt-2 text-xl text-ink/70">
          {next.kind}, {next.year}
        </p>
      </Link>
    </article>
  );
}
