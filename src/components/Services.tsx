"use client";

import { useState } from "react";
import Image from "next/image";
import { SectionLabel } from "@/components/SectionLabel";
import { Reveal } from "@/components/Reveal";
import { PlusIcon } from "@/components/icons";
import { services } from "@/lib/site-data";
import { cn } from "@/lib/utils";

export function Services() {
  const [active, setActive] = useState(0);

  return (
    <section id="services" className="relative bg-white px-6 py-24 sm:px-10 sm:py-32">
      <div className="mx-auto max-w-[1432px]">
        <SectionLabel number="01" label="Services" />

        <Reveal>
          <h2 className="mt-10 max-w-[20ch] font-serif text-[clamp(1.9rem,4vw,3rem)] font-normal leading-[1.1] tracking-[-0.03em] text-ink">
            We transform complex digital challenges into elegant, functional
            solutions by prioritizing clarity and purpose.
          </h2>
        </Reveal>

        <div className="mt-16 grid grid-cols-1 gap-12 lg:grid-cols-[minmax(0,549px)_1fr] lg:gap-16">
          {/* Swapping image */}
          <div className="relative aspect-[549/593] w-full overflow-hidden rounded-[20px] bg-neutral-100">
            {services.map((service, i) => (
              <Image
                key={service.title}
                src={service.image}
                alt={service.title}
                fill
                sizes="(max-width: 1024px) 100vw, 549px"
                className={cn(
                  "object-cover transition-opacity duration-500",
                  i === active ? "opacity-100" : "opacity-0"
                )}
                priority={i === 0}
              />
            ))}
          </div>

          {/* Accordion */}
          <div>
            {services.map((service, i) => {
              const open = i === active;
              return (
                <button
                  key={service.title}
                  type="button"
                  onClick={() => setActive(i)}
                  className="flex w-full items-start justify-between gap-6 border-t border-ink/10 py-7 text-left last:border-b sm:gap-12"
                >
                  <h3
                    className={cn(
                      "font-normal tracking-[-0.03em] transition-colors duration-300 text-[clamp(1.4rem,2.4vw,1.875rem)]",
                      open ? "text-ink" : "text-ink/35 hover:text-ink/60"
                    )}
                  >
                    {service.title}
                  </h3>

                  <div className="w-full max-w-[330px] shrink-0">
                    {open ? (
                      <p className="text-[17px] leading-[1.45] text-ink/85">
                        {service.description}
                      </p>
                    ) : (
                      <div className="flex justify-end pt-2">
                        <PlusIcon className="h-6 w-6 text-ink/40" />
                      </div>
                    )}
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
