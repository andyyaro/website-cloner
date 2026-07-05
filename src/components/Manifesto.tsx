import { Reveal } from "@/components/Reveal";

export function Manifesto() {
  return (
    <section className="relative flex min-h-[80vh] items-center justify-center overflow-hidden px-6 py-32 sm:px-10">
      <Reveal>
        <p className="mx-auto max-w-[22ch] text-center font-serif font-normal leading-[1.02] tracking-[-0.02em] text-white text-[clamp(2.25rem,5.5vw,5rem)]">
          We approach every project with curiosity, insight, and craft — driven
          to create digital work that leaves a lasting mark.
        </p>
      </Reveal>
    </section>
  );
}
