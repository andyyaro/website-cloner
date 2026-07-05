import { cn } from "@/lib/utils";

interface SectionLabelProps {
  number: string;
  label: string;
  /** align the label group; defaults to left */
  align?: "left" | "center";
  /** dark text on light sections, light text on gradient sections */
  tone?: "dark" | "light";
  className?: string;
}

export function SectionLabel({
  number,
  label,
  align = "left",
  tone = "dark",
  className,
}: SectionLabelProps) {
  return (
    <div
      className={cn(
        "flex items-center gap-3 text-[13px] font-medium tracking-[0.08em]",
        align === "center" && "justify-center",
        tone === "dark" ? "text-ink" : "text-white",
        className
      )}
    >
      <span className="tabular-nums">{number}</span>
      <span
        className={cn(
          "h-[7px] w-[7px] rounded-full",
          tone === "dark" ? "bg-navy" : "bg-white"
        )}
      />
      <span className="uppercase opacity-90">{label}</span>
    </div>
  );
}
