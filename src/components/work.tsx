"use client";

import { useRef } from "react";
import { ArrowUpRight } from "lucide-react";
import { gsap, useGSAP } from "@/lib/gsap";
import { projects, site } from "@/content/site";
import { Cover } from "./covers";
import { Scribble } from "./scribble";

const pad = (n: number) => String(n).padStart(2, "0");

// On large screens the section pins and vertical scrolling moves the
// projects sideways. On small screens it is a normal vertical list.
export function Work() {
  const root = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const counter = useRef<HTMLSpanElement>(null);
  const bar = useRef<HTMLSpanElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
        const el = track.current!;
        const distance = () => el.scrollWidth - window.innerWidth;
        gsap.to(el, {
          x: () => -distance(),
          ease: "none",
          scrollTrigger: {
            trigger: root.current,
            pin: true,
            scrub: 0.6,
            end: () => `+=${distance()}`,
            invalidateOnRefresh: true,
            onUpdate: (self) => {
              const i = Math.min(projects.length, Math.max(1, Math.ceil(self.progress * projects.length + 0.15)));
              if (counter.current) counter.current.textContent = pad(i);
              if (bar.current) bar.current.style.transform = `scaleX(${self.progress})`;
            },
          },
        });
        gsap.utils.toArray<HTMLElement>(".cover-art").forEach((art) => {
          gsap.fromTo(art, { xPercent: -6 }, {
            xPercent: 6,
            ease: "none",
            scrollTrigger: { trigger: root.current, start: "top top", end: () => `+=${distance()}`, scrub: 0.6 },
          });
        });
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} id="work" className="relative overflow-hidden bg-paper motion-reduce:overflow-x-auto">
      <div ref={track} className="flex flex-col gap-16 px-5 py-24 md:px-10 lg:h-svh lg:w-max lg:flex-row lg:items-center lg:gap-[5vw] lg:py-0 lg:pl-10 lg:pr-[8vw]">
        <header className="relative shrink-0 lg:w-[34vw]">
          <h2 className="display text-[clamp(3.4rem,9vw,10rem)]">
            Selected
            <br />
            <span className="relative inline-block">
              work
              <Scribble variant="underline" strokeWidth={4} className="absolute -bottom-[0.12em] left-0 h-[0.22em] w-full" />
            </span>
          </h2>
          <p className="mt-8 max-w-[30ch] text-lg text-graphite">
            Four recent projects, two on screen and two in print. Keep scrolling to move through them.
          </p>
          <p aria-hidden className="hand mt-6 hidden rotate-[-3deg] text-4xl text-pencil lg:block">this way →</p>
        </header>

        {projects.map((p, i) => {
          const body = (
            <>
              <div className="relative aspect-[8/5] overflow-hidden rounded-[1.75rem] bg-ink lg:aspect-auto lg:h-[58svh]">
                <div className="cover-art absolute inset-y-0 -inset-x-[7%] transition-transform duration-700 ease-out group-hover:scale-[1.04]">
                  <Cover name={p.cover} />
                </div>
              </div>
              <div className="mt-5 grid gap-x-8 gap-y-3 md:grid-cols-[auto_1fr] md:items-end">
                <h3 className="display text-[clamp(3rem,6.5vw,7rem)]">{p.title}</h3>
                <div className="md:pb-2 md:text-right">
                  <p className="font-semibold">
                    {p.kind}, {p.year}
                  </p>
                  <p className="ml-auto max-w-[44ch] text-graphite">{p.blurb}</p>
                </div>
              </div>
              <ul className="mt-4 flex flex-wrap gap-2">
                {p.tags.map((t) => (
                  <li key={t} className="rounded-full border border-ink/25 px-3.5 py-1 text-sm">
                    {t}
                  </li>
                ))}
              </ul>
            </>
          );
          return (
            <article key={p.title} className="shrink-0 lg:w-[62vw]" aria-label={`Project ${i + 1} of ${projects.length}: ${p.title}`}>
              {p.href ? (
                <a href={p.href} target="_blank" rel="noreferrer" data-cursor="View" className="group block">
                  {body}
                </a>
              ) : (
                <div className="group">{body}</div>
              )}
            </article>
          );
        })}

        <div className="flex shrink-0 flex-col items-start justify-center gap-6 lg:w-[30vw]">
          <p className="display text-[clamp(2.4rem,4.6vw,5rem)]">There&apos;s more where that came from.</p>
          <a
            href={site.socials[0].href}
            target="_blank"
            rel="noreferrer"
            className="group inline-flex items-center gap-3 rounded-full bg-ink px-7 py-4 font-medium text-paper transition-colors duration-200 hover:bg-pencil"
          >
            Browse everything on {site.socials[0].label}
            <ArrowUpRight aria-hidden className="size-5 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </a>
        </div>
      </div>

      <div aria-hidden className="pointer-events-none absolute inset-x-10 bottom-7 hidden items-center gap-5 lg:flex motion-reduce:lg:hidden">
        <p className="font-semibold tabular-nums">
          <span ref={counter}>01</span>
          <span className="text-graphite"> / {pad(projects.length)}</span>
        </p>
        <span className="relative block h-px flex-1 bg-ink/15">
          <span ref={bar} style={{ transform: "scaleX(0)" }} className="absolute inset-0 origin-left bg-pencil" />
        </span>
      </div>
    </section>
  );
}
