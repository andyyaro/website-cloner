import { SectionLabel } from "@/components/SectionLabel";
import { Reveal } from "@/components/Reveal";
import { ArrowButton } from "@/components/ArrowButton";
import { pricingPlans } from "@/lib/site-data";
import { cn } from "@/lib/utils";

export function Pricing() {
  return (
    <section id="pricing" className="relative bg-white px-6 py-24 sm:px-10 sm:py-32">
      <div className="mx-auto max-w-[1100px]">
        <SectionLabel number="07" label="Pricing" />

        <div className="mt-10 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <Reveal>
            <h2 className="font-serif text-[clamp(2.25rem,5vw,4rem)] font-normal leading-[1.02] tracking-[-0.03em] text-ink">
              Our transparent offer
            </h2>
          </Reveal>
          <Reveal delay={100}>
            <p className="max-w-[42ch] text-[17px] leading-[1.45] text-ink/70">
              We offer two ways to work together — a one-off project engagement
              or an ongoing monthly retainer. Pick whatever fits your needs.
            </p>
          </Reveal>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-6 lg:grid-cols-2">
          {pricingPlans.map((plan) => {
            const featured = plan.featured;
            return (
              <Reveal key={plan.period}>
                <div
                  className={cn(
                    "relative flex h-full min-h-[540px] flex-col items-center rounded-[14px] p-9 text-center sm:p-12",
                    featured
                      ? "bg-navy text-white"
                      : "border border-ink/10 bg-white text-ink"
                  )}
                >
                  {featured && (
                    <span className="absolute right-6 top-6 rounded-full bg-white/15 px-3 py-1 text-[12px] font-medium uppercase tracking-[0.06em] text-white/90">
                      Most popular
                    </span>
                  )}

                  <p
                    className={cn(
                      "font-serif text-[clamp(3rem,6vw,4.5rem)] font-normal leading-none tracking-[-0.03em]",
                      featured ? "text-white" : "text-ink"
                    )}
                  >
                    {plan.price}
                  </p>

                  {/* Period with side dividers */}
                  <div className="mt-6 flex w-full items-center gap-4">
                    <span
                      className={cn(
                        "h-px flex-1",
                        featured ? "bg-white/20" : "bg-ink/15"
                      )}
                    />
                    <span
                      className={cn(
                        "text-[15px] font-semibold",
                        featured ? "text-white" : "text-ink"
                      )}
                    >
                      {plan.period}
                    </span>
                    <span
                      className={cn(
                        "h-px flex-1",
                        featured ? "bg-white/20" : "bg-ink/15"
                      )}
                    />
                  </div>

                  <span
                    className={cn(
                      "mt-8 rounded-[8px] px-4 py-2 text-[14px] font-medium",
                      featured ? "bg-white/10 text-white" : "bg-ink/[0.06] text-ink"
                    )}
                  >
                    {plan.badge}
                  </span>
                  <p
                    className={cn(
                      "mt-3 text-[14px]",
                      featured ? "text-white/60" : "text-ink/50"
                    )}
                  >
                    {plan.subtitle}
                  </p>

                  <p
                    className={cn(
                      "mt-auto pt-10 text-[15px] leading-[1.5]",
                      featured ? "text-white/85" : "text-ink/75"
                    )}
                  >
                    {plan.description}
                  </p>

                  <ArrowButton
                    href="#contact"
                    variant={featured ? "block-light" : "block-dark"}
                    className="mt-6"
                  >
                    {plan.cta}
                  </ArrowButton>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
