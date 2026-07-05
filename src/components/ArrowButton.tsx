import type { ReactNode } from "react";
import { ArrowRightIcon } from "@/components/icons";
import { cn } from "@/lib/utils";

type Variant = "light" | "dark" | "ghost" | "block-light" | "block-dark";

interface ArrowButtonProps {
  children: ReactNode;
  href?: string;
  variant?: Variant;
  className?: string;
  arrow?: boolean;
}

const variants: Record<Variant, string> = {
  // frosted white pill, dark text
  light:
    "bg-white/80 text-ink backdrop-blur-md hover:bg-white shadow-[0_1px_2px_rgba(0,0,0,0.06)]",
  // near-black solid pill, white text
  dark: "bg-ink/90 text-white hover:bg-ink",
  // transparent, subtle border
  ghost:
    "bg-white/10 text-white backdrop-blur-md hover:bg-white/20 border border-white/15",
  // full-width light block (pricing / newsletter)
  "block-light":
    "w-full justify-center bg-white/85 text-ink backdrop-blur-md hover:bg-white",
  // full-width dark block (pricing)
  "block-dark": "w-full justify-center bg-ink text-white hover:bg-ink/90",
};

export function ArrowButton({
  children,
  href = "#",
  variant = "light",
  className,
  arrow = true,
}: ArrowButtonProps) {
  return (
    <a
      href={href}
      className={cn(
        "group inline-flex items-center gap-3 rounded-[10px] px-5 py-3.5 text-[15px] font-medium leading-none transition-colors duration-300",
        variants[variant],
        className
      )}
    >
      <span>{children}</span>
      {arrow && (
        <ArrowRightIcon className="h-[18px] w-[18px] transition-transform duration-300 group-hover:translate-x-1" />
      )}
    </a>
  );
}
