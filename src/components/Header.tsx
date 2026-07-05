"use client";

import { useEffect, useState } from "react";
import { navLinks } from "@/lib/site-data";
import { ArrowRightIcon } from "@/components/icons";
import { cn } from "@/lib/utils";

export function Header() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-2 pt-2">
      <div
        className={cn(
          "mx-auto flex h-[60px] items-center justify-between rounded-[14px] pl-8 pr-2.5 transition-all duration-500",
          scrolled
            ? "bg-white/70 shadow-[0_2px_20px_rgba(20,20,50,0.06)] backdrop-blur-xl"
            : "bg-transparent"
        )}
      >
        {/* Left: logo + tagline */}
        <a href="#" className="flex items-center gap-4">
          <span
            className={cn(
              "text-[22px] font-extrabold tracking-[-0.02em] transition-colors duration-500",
              scrolled ? "text-ink" : "text-white"
            )}
          >
            DEFORMO
          </span>
          <span
            className={cn(
              "h-[5px] w-[5px] rounded-full transition-colors duration-500",
              scrolled ? "bg-ink/40" : "bg-white/50"
            )}
          />
          <span
            className={cn(
              "hidden font-serif text-[19px] transition-colors duration-500 sm:inline",
              scrolled ? "text-ink/45" : "text-white/55"
            )}
          >
            Creative Collective
          </span>
        </a>

        {/* Right: nav pills + contact */}
        <nav className="flex items-center gap-1.5">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className={cn(
                "rounded-[9px] px-3.5 py-2 text-[14px] font-medium transition-colors duration-300",
                scrolled
                  ? "text-ink/80 hover:bg-ink/[0.06]"
                  : "bg-white/10 text-white/90 backdrop-blur-md hover:bg-white/20"
              )}
            >
              {link.label}
            </a>
          ))}
          <a
            href="#contact"
            className="group ml-1 inline-flex items-center gap-2 rounded-[9px] bg-ink px-4 py-2 text-[14px] font-medium text-white transition-colors duration-300 hover:bg-ink/85"
          >
            Contact us
            <ArrowRightIcon className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
          </a>
        </nav>
      </div>
    </header>
  );
}
