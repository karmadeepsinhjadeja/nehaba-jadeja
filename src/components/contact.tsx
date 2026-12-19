import { ArrowUp, ArrowUpRight } from "lucide-react";
import { site } from "@/content/site";
import { Magnetic } from "./magnetic";
import { Scribble } from "./scribble";

export function Contact() {
  return (
    <footer id="contact" className="bg-pencil px-5 pb-8 pt-24 text-paper md:px-10 md:pb-10 md:pt-40">
      <p className="hand rotate-[-2deg] text-4xl text-marker md:text-5xl">got a project? a logo? a half idea?</p>
      <div className="mt-6 flex flex-wrap items-end justify-between gap-10">
        <h2 className="display text-[clamp(3.6rem,15vw,19rem)]">
          Let&apos;s{" "}
          <span className="relative inline-block">
            talk
            <Scribble variant="underline" strokeWidth={5} className="absolute -bottom-[0.08em] left-0 h-[0.2em] w-full text-marker" />
          </span>
        </h2>
        <Magnetic>
          <a
            href={`mailto:${site.email}`}
            data-cursor="Email"
            className="flex size-36 items-center justify-center rounded-full bg-ink text-center text-lg font-semibold leading-tight text-paper transition-colors duration-200 hover:bg-marker hover:text-ink md:size-48 md:text-xl"
          >
            Email me
          </a>
        </Magnetic>
      </div>

      <div className="mt-20 grid gap-10 border-t border-paper/30 pt-8 md:grid-cols-[1fr_auto_auto] md:gap-20">
        <div>
          <a href={`mailto:${site.email}`} className="text-2xl font-semibold underline-offset-4 hover:underline md:text-3xl">
            {site.email}
          </a>
          <p className="mt-2 text-paper/75">{site.availability}</p>
        </div>
        <ul className="space-y-1.5">
          {site.socials.map((s) => (
            <li key={s.label}>
              <a href={s.href} target="_blank" rel="noreferrer" className="group inline-flex items-center gap-1.5 text-lg underline-offset-4 hover:underline">
                {s.label}
                <ArrowUpRight aria-hidden className="size-4 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </a>
            </li>
          ))}
        </ul>
        <a href="#top" className="group inline-flex items-center gap-3 self-start text-lg font-medium">
          Back to top
          <span className="flex size-11 items-center justify-center rounded-full border border-paper transition-colors duration-200 group-hover:bg-paper group-hover:text-pencil">
            <ArrowUp aria-hidden className="size-5" />
          </span>
        </a>
      </div>

      <div className="mt-16 flex flex-wrap justify-between gap-3 text-sm text-paper/70">
        <p>© 2026 {site.name}</p>
        <p>Designed in Figma, built with Next.js, GSAP and Motion</p>
      </div>
    </footer>
  );
}
