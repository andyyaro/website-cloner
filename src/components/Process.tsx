import { SectionLabel } from "@/components/SectionLabel";
import { Reveal } from "@/components/Reveal";
import { processSteps } from "@/lib/site-data";

export function Process() {
  return (
    <section className="relative overflow-hidden px-6 py-28 sm:px-10 sm:py-36">
      <div className="mx-auto max-w-[1000px]">
        <SectionLabel number="05" label="Process" align="center" tone="light" />

        <Reveal>
          <h2 className="mx-auto mt-8 max-w-[18ch] text-center font-serif text-[clamp(2.5rem,6vw,5rem)] font-normal leading-[1.02] tracking-[-0.03em] text-white">
            Our mission is to help businesses grow through strategic design
          </h2>
        </Reveal>

        <div className="mt-16 flex flex-col gap-5">
          {processSteps.map((step, i) => (
            <Reveal key={step.number} delay={i * 90}>
              <div className="flex items-start gap-6 rounded-[16px] border border-white/10 bg-white/5 p-8 backdrop-blur-md sm:gap-10 sm:p-10">
                <span className="font-serif text-[clamp(2.5rem,5vw,4.5rem)] font-normal leading-none text-white/20">
                  {step.number}
                </span>
                <div className="pt-1">
                  <h3 className="text-[clamp(1.25rem,2vw,1.6rem)] font-normal tracking-[-0.02em] text-white">
                    {step.title}
                  </h3>
                  <p className="mt-3 max-w-[46ch] text-[16px] leading-[1.45] text-white/70">
                    {step.description}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
