import Image from "next/image";
import Link from "next/link";
import { exploreCategoryLayout } from "@/data/homepage";
import { getCategoryBySlug } from "@/data/categories";
import { Container } from "@/components/ui/container";
import { SectionIntro } from "@/components/homepage/section-intro";
import { cn } from "@/lib/utils";

const spanBySize = {
  large: "col-span-2 row-span-2 lg:col-span-6",
  medium: "col-span-1 row-span-2 lg:col-span-3",
  small: "col-span-1 row-span-1 lg:col-span-4",
} as const;

export function ExploreCategories() {
  const tiles = exploreCategoryLayout
    .map((tile) => ({ ...tile, category: getCategoryBySlug(tile.slug) }))
    .filter((tile) => tile.category !== undefined);

  return (
    <section className="bg-background py-14 md:py-20">
      <Container>
        <SectionIntro
          eyebrow="Browse the range"
          title="Explore Categories"
          description="Twelve departments of practical finds — from the kitchen counter to the trailhead."
          linkHref="/categories"
          linkLabel="All categories"
        />

        <div className="grid auto-rows-[132px] grid-flow-row-dense grid-cols-2 gap-3 sm:auto-rows-[148px] lg:auto-rows-[160px] lg:grid-cols-12 lg:gap-4">
          {tiles.map((tile, index) => {
            const category = tile.category!;
            const label = tile.labelOverride ?? category.name;
            const href = tile.href ?? `/categories/${category.slug}`;
            const isLarge = tile.size === "large";
            const isSmall = tile.size === "small";

            return (
              <Link
                key={`${tile.slug}-${index}`}
                href={href}
                className={cn(
                  "group relative overflow-hidden rounded-2xl border border-border bg-primary",
                  spanBySize[tile.size]
                )}
              >
                <Image
                  src={category.image}
                  alt={label}
                  fill
                  sizes={isLarge ? "(max-width: 1024px) 100vw, 50vw" : "(max-width: 1024px) 50vw, 33vw"}
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div
                  className={cn(
                    "absolute inset-0 bg-gradient-to-t transition-opacity duration-300",
                    isLarge
                      ? "from-primary/90 via-primary/35 to-transparent"
                      : "from-primary/85 via-primary/25 to-transparent"
                  )}
                />

                <div className="absolute inset-0 flex flex-col justify-end p-4 sm:p-5">
                  <h3
                    className={cn(
                      "font-heading font-semibold uppercase tracking-[0.1em] text-white",
                      isLarge ? "text-2xl sm:text-3xl" : isSmall ? "text-[13px]" : "text-lg"
                    )}
                  >
                    {label}
                  </h3>
                  {!isSmall && (
                    <p className="mt-1.5 max-w-xs text-xs leading-relaxed text-white/80 sm:text-sm">
                      {tile.descriptor}
                    </p>
                  )}
                  {isLarge && (
                    <span className="mt-4 inline-flex w-fit items-center rounded-full bg-accent px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-white">
                      Shop {label}
                    </span>
                  )}
                  <span
                    className={cn(
                      "mt-1 text-[10px] font-medium uppercase tracking-[0.18em] text-highlight",
                      isSmall ? "opacity-0 transition-opacity duration-300 group-hover:opacity-100" : ""
                    )}
                  >
                    {isSmall ? tile.descriptor : `${category.productCount} products`}
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
