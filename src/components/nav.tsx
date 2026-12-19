"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { nav, site } from "@/content/site";
import { useSite } from "./providers";

const ease = [0.76, 0, 0.24, 1] as const;
const MotionLink = motion.create(Link);

export function Nav() {
  const [open, setOpen] = useState(false);
  const { lockScroll } = useSite();
  const home = usePathname() === "/";
  // On a project page, section links go back to the home page first.
  const to = (href: string) => (home || href === "#contact" ? href : `/${href}`);

  useEffect(() => {
    lockScroll(open);
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, lockScroll]);

  return (
    <>
      <header className="pointer-events-none fixed inset-x-0 top-0 z-[70] flex items-center justify-between px-5 py-5 text-white mix-blend-difference md:px-10 md:py-7">
        <Link href={home ? "#top" : "/"} aria-label={home ? `${site.name}, back to top` : `${site.name}, home`} className="hand pointer-events-auto text-5xl leading-none">
          {site.initials.toLowerCase()}.
        </Link>
        <button
          type="button"
          aria-expanded={open}
          aria-controls="site-menu"
          onClick={() => setOpen((v) => !v)}
          className="pointer-events-auto flex items-center gap-3 py-2 text-base font-medium"
        >
          <span>{open ? "Close" : "Menu"}</span>
          <span aria-hidden className="relative block h-3 w-8">
            <span className={`absolute left-0 top-0 h-0.5 w-full bg-current transition-transform duration-300 ${open ? "translate-y-[5px] rotate-45" : ""}`} />
            <span className={`absolute bottom-0 left-0 h-0.5 w-full bg-current transition-transform duration-300 ${open ? "-translate-y-[5px] -rotate-45" : ""}`} />
          </span>
        </button>
      </header>

      <AnimatePresence>
        {open && (
          <motion.nav
            id="site-menu"
            aria-label="Main"
            className="fixed inset-0 z-[60] flex flex-col justify-end bg-ink px-5 pb-8 pt-28 text-paper md:px-10 md:pb-10"
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0% 0)" }}
            exit={{ clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.7, ease }}
          >
            <ul className="flex flex-col">
              {nav.map((item, i) => (
                <li key={item.href} className="overflow-hidden border-t border-paper/15 last:border-b">
                  <MotionLink
                    href={to(item.href)}
                    onClick={() => setOpen(false)}
                    className="group flex items-baseline justify-between gap-6 py-2 md:py-3"
                    initial={{ y: "110%" }}
                    animate={{ y: 0 }}
                    exit={{ y: "110%", transition: { duration: 0.3 } }}
                    transition={{ duration: 0.8, delay: 0.25 + i * 0.06, ease: [0.16, 1, 0.3, 1] }}
                  >
                    <span className="display text-[13vw] transition-colors duration-200 group-hover:text-pencil md:text-[min(8.5vw,14vh)]">
                      {item.label}
                    </span>
                    <span className="hand hidden -rotate-2 text-4xl text-marker opacity-0 transition-opacity duration-200 group-hover:opacity-100 group-focus-visible:opacity-100 md:block">
                      {item.note}
                    </span>
                  </MotionLink>
                </li>
              ))}
            </ul>
            <div className="mt-8 flex flex-wrap items-center justify-between gap-4 text-paper/70">
              <a href={`mailto:${site.email}`} className="underline-offset-4 hover:text-paper hover:underline">
                {site.email}
              </a>
              <ul className="flex gap-6">
                {site.socials.map((s) => (
                  <li key={s.label}>
                    <a href={s.href} target="_blank" rel="noreferrer" className="underline-offset-4 hover:text-paper hover:underline">
                      {s.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </>
  );
}
