import { questions } from "@/content/site";
import { Scribble } from "./scribble";

const tilt = ["-rotate-1", "rotate-1", "-rotate-2", "rotate-2", "-rotate-1", "rotate-1"];

export function Questions() {
  return (
    <section id="questions" className="px-5 py-24 md:px-10 md:py-40">
      <h2 className="display text-[clamp(3rem,9vw,10rem)]">
        Before you{" "}
        <span className="relative inline-block">
          ask
          <Scribble variant="circle" strokeWidth={4} className="absolute -inset-x-[0.16em] -inset-y-[0.12em] h-[1.24em] w-[calc(100%+0.32em)]" />
        </span>
      </h2>
      <dl className="mt-16 grid gap-x-12 gap-y-14 md:mt-24 md:grid-cols-2 xl:grid-cols-3">
        {questions.map((item, i) => (
          <div key={item.q} className="border-t border-ink/20 pt-5">
            <dt className="text-2xl font-bold leading-tight md:text-3xl">{item.q}</dt>
            <dd className={`hand mt-4 max-w-[26ch] origin-left text-[2.4rem] text-pencil md:text-[2.75rem] ${tilt[i % tilt.length]}`}>
              {item.a}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
