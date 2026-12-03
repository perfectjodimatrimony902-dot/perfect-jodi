"use client";

import { Link } from "@/lib/navigation";
import { useDemoState } from "@/lib/store";
import { cn } from "@/lib/utils";

/** Text logo — name comes from website settings (defaults to BRAND.name). */
export function Logo({
  className,
  inverted = false,
  size = "default",
}: {
  className?: string;
  inverted?: boolean;
  size?: "default" | "lg";
}) {
  const { settings } = useDemoState();
  const [first, ...rest] = settings.siteName.trim().split(/\s+/);
  const isLg = size === "lg";

  return (
    <Link
      to="/"
      className={cn("group inline-flex items-center gap-2.5 sm:gap-3 shrink-0 whitespace-nowrap select-none", className)}
      aria-label={`${settings.siteName} home`}
    >
      <span
        className={cn(
          "flex items-center justify-center rounded-full border font-bold shrink-0 shadow-sm transition-all duration-300 ease-out group-hover:scale-105 group-hover:-rotate-3 group-hover:shadow-[0_0_18px_rgba(212,175,55,0.45)] group-hover:border-gold",
          isLg ? "h-12 w-12 text-2xl" : "h-10 w-10 text-xl",
          inverted ? "border-gold text-gold" : "border-gold/60 bg-primary text-gold",
        )}
        aria-hidden
      >
        {first?.[0]}
        {rest[0]?.[0]}
      </span>
      <div className="flex flex-col shrink-0">
        <span
          className={cn(
            "font-bold tracking-tight leading-none whitespace-nowrap transition-transform duration-300 ease-out group-hover:translate-x-0.5",
            isLg ? "text-3xl sm:text-4xl" : "text-xl sm:text-2xl",
            inverted ? "text-white" : "text-primary",
          )}
        >
          {first}
          {rest.length > 0 && <span className="text-gold font-bold"> {rest.join(" ")}</span>}
        </span>
        <span
          className={cn(
            "tracking-normal font-semibold mt-0.5 whitespace-nowrap leading-snug transition-colors duration-200",
            isLg ? "text-xs sm:text-sm text-gold" : "text-[11px] sm:text-xs",
            !isLg && (inverted ? "text-gold" : "text-foreground/85 dark:text-stone-200"),
          )}
        >
          जहाँ रिश्ते बनें खास
        </span>
      </div>
    </Link>
  );
}
