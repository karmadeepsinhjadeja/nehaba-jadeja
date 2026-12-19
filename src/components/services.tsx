import { services } from "@/content/site";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "./ui/accordion";

export function Services() {
  return (
    <section id="services" className="bg-ink px-5 py-24 text-paper md:px-10 md:py-40">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <h2 className="display text-[clamp(3rem,9vw,10rem)]">
          What you can
          <br />
          hire me for
        </h2>
        <p className="hand rotate-[-3deg] text-4xl text-marker md:text-5xl">(pick one, or all four)</p>
      </div>

      <Accordion type="single" collapsible defaultValue={services[0].title} className="mt-14 border-t border-paper/20 md:mt-20">
        {services.map((s) => (
          <AccordionItem key={s.title} value={s.title} className="border-paper/20">
            <AccordionTrigger className="py-6 transition-colors duration-200 hover:text-marker md:py-8">
              <span className="display text-[clamp(1.9rem,5.2vw,5.5rem)]">{s.title}</span>
            </AccordionTrigger>
            <AccordionContent className="grid gap-8 md:grid-cols-2 md:pb-12">
              <p className="max-w-[46ch] text-lg text-paper/80 md:text-xl">{s.body}</p>
              <ul className="flex flex-wrap content-start gap-2">
                {s.items.map((item) => (
                  <li key={item} className="rounded-full border border-paper/30 px-4 py-1.5">
                    {item}
                  </li>
                ))}
              </ul>
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </section>
  );
}
