import { ArrowButton } from "@/components/ArrowButton";

export function Hero() {
  return (
    <section className="relative flex min-h-screen flex-col justify-center overflow-hidden px-6 sm:px-10">
      {/* Centered display headline */}
      <div className="flex flex-1 items-center justify-center pt-24">
        <h1 className="max-w-[16ch] text-center font-serif font-normal leading-[0.98] tracking-[-0.03em] text-white text-[clamp(3rem,9vw,7.2rem)]">
          A creative agency built to disrupt.
        </h1>
      </div>

      {/* Bottom-left tagline + CTA */}
      <div className="flex flex-col items-start gap-6 pb-14 sm:flex-row sm:items-center sm:gap-8">
        <p className="max-w-[27rem] text-[17px] leading-[1.45] text-white/90">
          We bridge design, technology, and strategy to create products that
          make a meaningful impact.
        </p>
        <ArrowButton href="#contact" variant="light">
          Work with Us
        </ArrowButton>
      </div>
    </section>
  );
}
