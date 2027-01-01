"use client";

import { ArrowUpRight } from "lucide-react";
import { SafeReveal } from "@/components/SafeReveal";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { FAQ_ITEMS, PROCESS_PHASES, WHY_ITEMS, whatsappUrl } from "@/app/site-content";

export function ProcessAndFaq() {
  return (
    <>
      <section id="process" className="border-t border-[#E3DBD0] bg-[#FAF7F2] py-20 sm:py-24 lg:py-28">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <SafeReveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#9A7844] uppercase">
                How We Work
              </p>
              <h2 className="mt-3 font-serif text-[clamp(2.2rem,4vw,3.5rem)] leading-[1.08] font-medium tracking-[-0.02em] text-[#241C16]">
                From our first hello to{" "}
                <em className="font-normal italic text-[#8F6D39]">your new home.</em>
              </h2>
            </SafeReveal>

            <a
              href={whatsappUrl(
                "Hello Shreeji Furniture, I would like to schedule a site visit for my home. Please share your availability."
              )}
              className="inline-flex w-fit items-center gap-2 rounded-full border border-[#241C16]/25 bg-white px-6 py-3 text-[13.5px] font-medium text-[#241C16] transition-all hover:border-[#241C16] hover:bg-[#241C16] hover:text-[#FAF7F2]"
            >
              <span>Schedule a Site Visit</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>

          <div data-reveal-group className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {PROCESS_PHASES.map((group) => (
              <div key={group.phase} data-reveal-item className="h-full">
                <div className="flex h-full flex-col rounded-[22px] border border-[#E3DBD0] bg-white p-6 shadow-[0_12px_35px_-26px_rgba(36,28,22,0.28)]">
                  <div className="border-b border-[#E3DBD0] pb-4">
                    <span className="text-[11px] font-semibold tracking-[0.18em] text-[#B08D57] uppercase">
                      {group.phase}
                    </span>
                    <h3 className="mt-1 font-serif text-[25px] font-medium text-[#241C16]">
                      {group.label}
                    </h3>
                  </div>

                  <div className="mt-5 space-y-5">
                    {group.steps.map((step) => (
                      <div key={step.num} className="flex gap-3.5">
                        <span className="mt-0.5 inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#EFEAE1] text-[11px] font-semibold text-[#8F6D39]">
                          {step.num}
                        </span>
                        <div>
                          <h4 className="text-[15px] font-semibold text-[#241C16]">{step.title}</h4>
                          <p className="mt-1 text-[13px] leading-relaxed text-[#6B5E52]">
                            {step.desc}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#EFEAE1]/75 py-20 sm:py-24">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
            <SafeReveal className="lg:col-span-4">
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#9A7844] uppercase">
                The Shreeji Difference
              </p>
              <h2 className="mt-3 font-serif text-[clamp(2rem,3.6vw,3.1rem)] leading-[1.08] font-medium tracking-[-0.02em] text-[#241C16]">
                Beautiful spaces.
                <br />
                <em className="font-normal italic text-[#8F6D39]">Dependable hands.</em>
              </h2>
              <p className="mt-4 text-[15px] leading-relaxed text-[#6B5E52]">
                Backed by 22+ years of practical experience in Ahmedabad homes, we focus on lasting
                quality and honest guidance.
              </p>
            </SafeReveal>

            <div data-reveal-group className="grid gap-4 sm:grid-cols-2 lg:col-span-8 lg:grid-cols-3">
              {WHY_ITEMS.map((item) => (
                <div key={item.num} data-reveal-item className="h-full">
                  <div className="flex h-full flex-col rounded-2xl border border-[#DFD6C9] bg-[#FAF7F2] p-5">
                    <span className="text-[11px] font-semibold tracking-[0.16em] text-[#B08D57]">
                      {item.num}
                    </span>
                    <h3 className="mt-3 text-[16px] font-semibold text-[#241C16]">{item.title}</h3>
                    <p className="mt-2 text-[13.5px] leading-relaxed text-[#6B5E52]">
                      {item.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1000px] px-4 py-20 sm:px-6 sm:py-24">
        <SafeReveal className="text-center">
          <p className="text-[11px] font-semibold tracking-[0.22em] text-[#9A7844] uppercase">
            Good to Know
          </p>
          <h2 className="mt-3 font-serif text-[clamp(2rem,3.6vw,3rem)] leading-[1.1] font-medium tracking-[-0.02em] text-[#241C16]">
            Frequently asked <em className="font-normal italic text-[#8F6D39]">questions.</em>
          </h2>
        </SafeReveal>

        <Accordion type="single" collapsible className="mt-10 space-y-3">
          {FAQ_ITEMS.map((item, idx) => (
            <AccordionItem
              key={item.q}
              value={`faq-${idx}`}
              className="overflow-hidden rounded-2xl border border-[#E3DBD0] bg-white px-6"
            >
              <AccordionTrigger className="py-5 text-left font-serif text-[21px] font-medium text-[#241C16] hover:no-underline [&>svg]:text-[#B08D57]">
                {item.q}
              </AccordionTrigger>
              <AccordionContent className="pb-5 text-[14.5px] leading-relaxed text-[#6B5E52]">
                {item.a}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </section>
    </>
  );
}
