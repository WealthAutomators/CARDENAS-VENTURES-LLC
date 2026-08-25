import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { lifestyleDestinations } from "@/data/homepage";
import { Container } from "@/components/ui/container";
import { SectionIntro } from "@/components/homepage/section-intro";
import { cn } from "@/lib/utils";

const spanBySize = {
  large: "col-span-2 row-span-2",
  medium: "col-span-2 row-span-1",
  small: "col-span-1 row-span-1 lg:col-span-2",
} as const;

export function ShopByLifestyle() {
  return (
    <section className="border-y border-border bg-card py-14 md:py-20">
      <Container>
        <SectionIntro
          eyebrow="Where life happens"
          title="Shop By Lifestyle"
          description="Five ways to browse — grouped by where you are rather than what aisle it sits in."
          linkHref="/shop"
          linkLabel="Shop everything"
        />

        <div className="grid auto-rows-[150px] grid-cols-2 gap-3 sm:auto-rows-[170px] lg:grid-cols-4 lg:auto-rows-[190px] lg:gap-4">
          {lifestyleDestinations.map((destination) => {
            const isLarge = destination.size === "large";

            return (
              <Link
                key={destination.id}
                href={destination.href}
                className={cn(
                  "group relative overflow-hidden rounded-2xl border border-border bg-primary",
                  spanBySize[destination.size]
                )}
              >
                <Image
                  src={destination.image}
                  alt={destination.title}
                  fill
                  sizes={isLarge ? "(max-width: 1024px) 100vw, 50vw" : "(max-width: 1024px) 50vw, 50vw"}
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-tr from-primary/90 via-primary/40 to-transparent" />

                <div className="absolute inset-0 flex flex-col justify-end gap-1.5 p-5 sm:p-6">
                  <h3
                    className={cn(
                      "font-heading font-semibold uppercase tracking-[0.12em] text-white",
                      isLarge ? "text-2xl sm:text-4xl" : "text-base sm:text-xl"
                    )}
                  >
                    {destination.title}
                  </h3>
                  <p
                    className={cn(
                      "max-w-sm leading-relaxed text-white/80",
                      isLarge ? "text-sm sm:text-base" : "text-xs sm:text-sm"
                    )}
                  >
                    {destination.description}
                  </p>
                  <span className="mt-1 inline-flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.2em] text-highlight">
                    Explore
                    <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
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
