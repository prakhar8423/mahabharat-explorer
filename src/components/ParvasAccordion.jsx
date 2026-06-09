import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Sparkles } from "lucide-react";
import { parvas } from "@/data/parvas";

export function ParvasAccordion() {
  return (
    <Accordion type="single" collapsible className="w-full space-y-3">
      {parvas.map((parva) => (
        <AccordionItem
          key={parva.number}
          value={`parva-${parva.number}`}
          className="overflow-hidden rounded-xl border border-border bg-card px-0 data-[state=open]:border-primary/40"
        >
          <AccordionTrigger className="gap-4 px-5 py-4 hover:no-underline">
            <div className="flex flex-1 items-center gap-4 text-left">
              <span className="grid size-11 shrink-0 place-items-center rounded-lg bg-primary/10 font-display text-lg font-bold text-primary">
                {parva.number}
              </span>
              <div className="min-w-0">
                <div className="devanagari text-sm text-muted-foreground">
                  {parva.sanskritName}
                </div>
                <div className="font-display text-base font-semibold leading-tight">
                  {parva.englishName}
                </div>
              </div>
            </div>
          </AccordionTrigger>
          <AccordionContent className="px-5 pb-5">
            <div className="border-t border-border pt-4">
              <p className="text-pretty leading-relaxed text-foreground/90">
                {parva.summary}
              </p>

              <h4 className="mt-5 flex items-center gap-2 font-display text-sm font-semibold uppercase tracking-wide text-primary">
                <Sparkles className="size-4" /> Key Events
              </h4>
              <ul className="mt-2 space-y-1.5">
                {parva.keyEvents.map((event) => (
                  <li
                    key={event}
                    className="flex gap-2.5 text-sm leading-relaxed text-foreground/90"
                  >
                    <span
                      aria-hidden
                      className="mt-2 size-1.5 shrink-0 rounded-full bg-primary"
                    />
                    {event}
                  </li>
                ))}
              </ul>

              <p className="mt-5 text-xs font-medium uppercase tracking-wide text-muted-foreground">
                Approx. {parva.shlokas.toLocaleString()} shlokas
              </p>
            </div>
          </AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  );
}
