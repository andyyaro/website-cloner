import Image from "next/image";
import { SectionLabel } from "@/components/SectionLabel";
import { Reveal } from "@/components/Reveal";
import { ArrowRightIcon } from "@/components/icons";
import { projects } from "@/lib/site-data";

export function Projects() {
  return (
    <section id="projects" className="relative bg-white px-6 py-24 sm:px-10 sm:py-32">
      <div className="mx-auto max-w-[1432px]">
        <SectionLabel number="03" label="Projects" />

        <Reveal>
          <h2 className="mt-8 font-serif text-[clamp(2.5rem,6vw,5rem)] font-normal leading-[1.02] tracking-[-0.03em] text-ink">
            Browse <span className="text-ink/30">our latest creations</span>
          </h2>
        </Reveal>

        <div className="mt-14 flex flex-col gap-10">
          {projects.map((project) => (
            <Reveal key={project.name}>
              <article className="relative h-[70vh] min-h-[520px] w-full overflow-hidden rounded-[18px] bg-neutral-900">
                <Image
                  src={project.image}
                  alt={project.name}
                  fill
                  sizes="(max-width: 1024px) 100vw, 1432px"
                  className="object-cover"
                />

                {/* Overlay description */}
                <p className="absolute left-8 top-8 max-w-[60%] font-serif text-[clamp(1.5rem,3.2vw,3rem)] font-normal leading-[1.12] tracking-[-0.02em] text-white/35 sm:left-12 sm:top-12">
                  {project.description}
                </p>

                {/* Info card */}
                <div className="absolute bottom-6 right-6 w-[min(360px,calc(100%-3rem))] rounded-[14px] bg-white p-7 sm:bottom-8 sm:right-8">
                  <h3 className="text-[28px] font-normal tracking-[-0.02em] text-ink">
                    {project.name}
                  </h3>
                  <span className="mt-4 inline-block rounded-[6px] bg-navy px-3 py-1.5 text-[13px] font-medium text-white">
                    {project.tag}
                  </span>
                  <a
                    href={project.href}
                    className="group mt-8 flex items-center gap-3 text-[15px] font-medium text-ink"
                  >
                    Read Case Study
                    <ArrowRightIcon className="h-[18px] w-[18px] transition-transform duration-300 group-hover:translate-x-1" />
                  </a>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
