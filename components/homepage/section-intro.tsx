import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

interface SectionIntroProps {
  eyebrow?: string;
  title: string;
  description?: string;
  linkHref?: string;
  linkLabel?: string;
  tone?: "light" | "dark";
  align?: "start" | "center";
  className?: string;
}

export function SectionIntro({
  eyebrow,
  title,
  description,
  linkHref,
  linkLabel = "View all",
  tone = "light",
  align = "start",
  className,
}: SectionIntroProps) {
  const dark = tone === "dark";

  return (
    <div
      className={cn(
        "mb-10 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between",
        align === "center" && "sm:flex-col sm:items-center sm:text-center",
        className
      )}
    >
      <div className={cn("max-w-2xl", align === "center" && "sm:mx-auto")}>
        {eyebrow && (
          <p
            className={cn(
              "text-[11px] font-semibold uppercase tracking-[0.28em]",
              dark ? "text-highlight" : "text-secondary"
            )}
          >
            {eyebrow}
          </p>
        )}
        <h2
          className={cn(
            "mt-3 font-display text-3xl font-medium leading-tight tracking-tight sm:text-4xl lg:text-[2.75rem]",
            dark ? "text-primary-foreground" : "text-primary"
          )}
        >
          {title}
        </h2>
        {description && (
          <p
            className={cn(
              "mt-4 text-sm leading-relaxed sm:text-base",
              dark ? "text-primary-foreground/75" : "text-muted-foreground"
            )}
          >
            {description}
          </p>
        )}
      </div>

      {linkHref && (
        <Link
          href={linkHref}
          className={cn(
            "group inline-flex shrink-0 items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.18em] transition-colors",
            dark ? "text-highlight hover:text-white" : "text-secondary hover:text-accent"
          )}
        >
          {linkLabel}
          <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
        </Link>
      )}
    </div>
  );
}
