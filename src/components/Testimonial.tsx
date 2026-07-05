import { SectionLabel } from "@/components/SectionLabel";
import { Reveal } from "@/components/Reveal";

export function Testimonial() {
  return (
    <section className="relative overflow-hidden px-6 py-28 sm:px-10 sm:py-40">
      <div className="mx-auto max-w-[1100px]">
        <SectionLabel
          number="06"
          label="Client Success Stories"
          align="center"
          tone="light"
        />

        <Reveal>
          <p className="mx-auto mt-8 max-w-[60ch] text-center text-[18px] leading-[1.45] text-white/80">
            Behind every great project is a company that dared to think
            differently. We&apos;re proud to have worked with some of the most
            ambitious ones out there.
          </p>
        </Reveal>

        <Reveal delay={120}>
          <blockquote className="mx-auto mt-16 max-w-[24ch] text-center font-serif text-[clamp(2rem,5vw,4rem)] font-normal leading-[1.08] tracking-[-0.02em] text-white">
            &ldquo;Working with Deformo was unlike any agency experience
            we&apos;d had before. They understood our vision and delivered
            something we couldn&apos;t have imagined on our own.&rdquo;
          </blockquote>
        </Reveal>

        <Reveal delay={220}>
          <div className="mt-12 text-center text-white/70">
            <span className="block text-2xl">—</span>
            <p className="mt-4 text-[16px] font-medium">
              Sarah Okonkwo, Founder &amp; CEO
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
