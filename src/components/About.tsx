import { SectionLabel } from "@/components/SectionLabel";
import { Reveal } from "@/components/Reveal";
import { stats } from "@/lib/site-data";
import { cn } from "@/lib/utils";

export function About() {
  return (
    <section
      id="about"
      className="relative overflow-hidden px-6 py-28 sm:px-10 sm:py-36"
    >
      <div className="mx-auto max-w-[1432px]">
        <SectionLabel number="02" label="About Deformo" tone="light" />

        <div className="mt-12 flex flex-col gap-10 lg:flex-row lg:items-start lg:justify-between">
          <Reveal>
            <h2 className="max-w-[15ch] font-serif text-[clamp(2.75rem,6.5vw,6rem)] font-normal leading-[0.98] tracking-[-0.03em] text-white">
              We&apos;re not your typical agency.
            </h2>
          </Reveal>
          <Reveal delay={120}>
            <p className="max-w-[34ch] text-[18px] leading-[1.4] text-white/90 lg:pt-4">
              Deformo was born from the belief that digital world should be both
              beautiful and functional. Our team combines diverse backgrounds in
              design, technology, and business to deliver solutions that stand
              out in the digital landscape.
            </p>
          </Reveal>
        </div>

        {/* Staggered stat cards */}
        <div className="mt-24 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat, i) => (
            <Reveal
              key={stat.caption}
              delay={i * 110}
              className={cn(
                "lg:[&]:mt-[var(--offset)]",
                i === 0 && "[--offset:0px]",
                i === 1 && "[--offset:70px]",
                i === 2 && "[--offset:140px]",
                i === 3 && "[--offset:210px]"
              )}
            >
              <div className="flex h-[380px] flex-col justify-between rounded-[14px] border-l-2 border-white/40 bg-white/10 p-7 backdrop-blur-md">
                <h3 className="whitespace-pre-line font-normal leading-[1.05] tracking-[-0.02em] text-white text-[clamp(2rem,2.6vw,2.6rem)]">
                  {stat.value}
                  {stat.label && `\n${stat.label}`}
                </h3>
                <span className="text-[12px] font-medium uppercase tracking-[0.08em] text-white/70">
                  {stat.caption}
                </span>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
