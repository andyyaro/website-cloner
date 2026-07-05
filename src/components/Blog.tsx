import Image from "next/image";
import { SectionLabel } from "@/components/SectionLabel";
import { Reveal } from "@/components/Reveal";
import { ArrowRightIcon } from "@/components/icons";
import { blogPosts } from "@/lib/site-data";

export function Blog() {
  return (
    <section id="blog" className="relative bg-white px-6 py-24 sm:px-10 sm:py-32">
      <div className="mx-auto max-w-[1432px]">
        <SectionLabel number="08" label="Blog" />

        <div className="mt-10 grid grid-cols-1 gap-12 lg:grid-cols-[minmax(0,320px)_1fr] lg:gap-16">
          {/* Heading column */}
          <div className="flex flex-col">
            <Reveal>
              <h2 className="font-serif text-[clamp(2.25rem,4vw,3.25rem)] font-normal leading-[1.05] tracking-[-0.03em] text-ink">
                Our company insights
              </h2>
              <p className="mt-4 text-[18px] text-ink/50">Latest articles.</p>
            </Reveal>
            <a
              href="#"
              className="group mt-auto hidden items-center gap-3 pt-10 text-[15px] font-medium text-ink lg:flex"
            >
              View all posts
              <ArrowRightIcon className="h-[18px] w-[18px] transition-transform duration-300 group-hover:translate-x-1" />
            </a>
          </div>

          {/* Cards */}
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2">
            {blogPosts.map((post) => (
              <Reveal key={post.title}>
                <a href={post.href} className="group block">
                  <div className="relative aspect-square w-full overflow-hidden rounded-[14px] bg-neutral-900">
                    <Image
                      src={post.image}
                      alt={post.title}
                      fill
                      sizes="(max-width: 640px) 100vw, 40vw"
                      className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                    />
                  </div>
                  <span className="mt-5 block text-[12px] font-medium uppercase tracking-[0.08em] text-ink/45">
                    {post.category}
                  </span>
                  <h3 className="mt-2 text-[20px] font-normal leading-[1.25] tracking-[-0.01em] text-ink">
                    {post.title}
                  </h3>
                  <p className="mt-3 text-[15px] leading-[1.45] text-ink/60">
                    {post.excerpt}
                  </p>
                </a>
              </Reveal>
            ))}
          </div>

          <a
            href="#"
            className="group flex items-center gap-3 text-[15px] font-medium text-ink lg:hidden"
          >
            View all posts
            <ArrowRightIcon className="h-[18px] w-[18px]" />
          </a>
        </div>
      </div>
    </section>
  );
}
