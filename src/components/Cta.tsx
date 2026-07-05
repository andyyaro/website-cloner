import { SectionLabel } from "@/components/SectionLabel";
import { Reveal } from "@/components/Reveal";
import { ArrowButton } from "@/components/ArrowButton";
import { ArrowRightIcon } from "@/components/icons";
import { footerLinks } from "@/lib/site-data";

export function Cta() {
  return (
    <section
      id="contact"
      className="relative overflow-hidden px-6 pb-16 pt-28 sm:px-10 sm:pt-40"
    >
      <div className="mx-auto max-w-[1432px]">
        <div className="grid grid-cols-1 gap-16 lg:grid-cols-[1fr_minmax(0,480px)] lg:gap-24">
          {/* CTA copy */}
          <div>
            <SectionLabel number="01" label="Get in Touch" tone="light" />
            <Reveal>
              <h2 className="mt-10 max-w-[14ch] font-serif text-[clamp(2.75rem,6.5vw,5.5rem)] font-normal leading-[0.98] tracking-[-0.03em] text-white">
                Ready to build something you&apos;re proud of?
              </h2>
              <p className="mt-8 max-w-[46ch] text-[18px] leading-[1.45] text-white/85">
                Most agencies will take your brief and disappear for weeks. We
                don&apos;t work like that — reach out today and we&apos;ll get
                back to you within 24 hours.
              </p>
              <div className="mt-10 flex flex-wrap gap-4">
                <ArrowButton href="#contact" variant="light">
                  Start a Project
                </ArrowButton>
                <ArrowButton href="#projects" variant="ghost">
                  See our Work
                </ArrowButton>
              </div>
            </Reveal>
          </div>

          {/* Navigation rows */}
          <div className="flex flex-col justify-end gap-3">
            {footerLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="group flex items-center justify-between rounded-[12px] border border-white/10 bg-white/[0.07] px-6 py-5 backdrop-blur-md transition-colors duration-300 hover:bg-white/[0.14]"
              >
                <span className="text-[19px] text-white">{link.label}</span>
                <ArrowRightIcon className="h-5 w-5 text-white/80 transition-transform duration-300 group-hover:translate-x-1" />
              </a>
            ))}
          </div>
        </div>

        {/* Transition line */}
        <Reveal>
          <p className="mt-28 text-center font-serif text-[clamp(2.25rem,6vw,5rem)] font-normal leading-[1.02] tracking-[-0.03em] text-white sm:mt-40">
            A new age of design is here.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
