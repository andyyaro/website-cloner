import { SectionLabel } from "@/components/SectionLabel";
import { Reveal } from "@/components/Reveal";
import { ArrowButton } from "@/components/ArrowButton";

export function Philosophy() {
  return (
    <section className="relative overflow-hidden px-6 py-28 sm:px-10 sm:py-40">
      <div className="mx-auto max-w-[1432px]">
        <SectionLabel number="04" label="Our Philosophy" tone="light" />

        <Reveal>
          <h2 className="mt-12 max-w-[16ch] font-serif text-[clamp(2.75rem,8vw,7rem)] font-normal leading-[0.98] tracking-[-0.03em] text-white">
            Bold moves. Adaptive thinking. Distinct results.
          </h2>
        </Reveal>

        <div className="mt-16 flex justify-end lg:mt-24">
          <Reveal delay={120} className="max-w-[34rem]">
            <p className="text-[18px] leading-[1.45] text-white/90">
              Exceptional design emerges from deliberate disruption and
              innovative frameworks that transform digital experiences into
              memorable, boundary-defying interactions.
            </p>
            <ArrowButton href="#about" variant="ghost" className="mt-8">
              Get to know us
            </ArrowButton>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
