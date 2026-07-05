"use client";

import { useState } from "react";
import { SectionLabel } from "@/components/SectionLabel";
import { ArrowButton } from "@/components/ArrowButton";
import { PlusIcon } from "@/components/icons";
import { faqs } from "@/lib/site-data";
import { cn } from "@/lib/utils";

export function Faq() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section className="relative overflow-hidden px-6 py-28 sm:px-10 sm:py-36">
      <div className="mx-auto grid max-w-[1432px] grid-cols-1 gap-14 lg:grid-cols-[minmax(0,380px)_1fr] lg:gap-20">
        {/* Left intro */}
        <div>
          <SectionLabel number="09" label="FAQ" tone="light" />
          <h2 className="mt-8 font-serif text-[clamp(2.25rem,4vw,3.25rem)] font-normal leading-[1.05] tracking-[-0.03em] text-white">
            Frequently asked questions
          </h2>
          <p className="mt-6 max-w-[36ch] text-[16px] leading-[1.5] text-white/75">
            Get quick answers about working with us and our approach to digital
            solutions. Can&apos;t find what you&apos;re looking for? Reach out
            below!
          </p>
          <ArrowButton href="#contact" variant="ghost" className="mt-8">
            Contact Us
          </ArrowButton>
        </div>

        {/* Accordion */}
        <div>
          {faqs.map((faq, i) => {
            const isOpen = open === i;
            return (
              <div key={faq.question} className="border-t border-white/15 last:border-b">
                <button
                  type="button"
                  onClick={() => setOpen(isOpen ? null : i)}
                  className="flex w-full items-center justify-between gap-6 py-6 text-left"
                >
                  <span className="text-[clamp(1.1rem,1.6vw,1.35rem)] font-normal tracking-[-0.01em] text-white">
                    {faq.question}
                  </span>
                  <PlusIcon
                    className={cn(
                      "h-6 w-6 shrink-0 text-white/70 transition-transform duration-300",
                      isOpen && "rotate-45"
                    )}
                  />
                </button>
                <div
                  className={cn(
                    "grid transition-all duration-500 ease-out",
                    isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                  )}
                >
                  <div className="overflow-hidden">
                    <p className="max-w-[60ch] pb-7 text-[16px] leading-[1.55] text-white/70">
                      {faq.answer}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
