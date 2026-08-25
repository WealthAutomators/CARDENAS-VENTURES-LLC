import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { heroSupportCards } from "@/data/homepage";
import { Container } from "@/components/ui/container";

export function HeroSupportCards() {
  return (
    <section className="bg-background py-12 md:py-16">
      <Container>
        <div className="grid gap-5 md:grid-cols-3">
          {heroSupportCards.map((card) => (
            <Link
              key={card.id}
              href={card.href}
              className="group relative flex flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
            >
              <div className="relative aspect-[16/10] overflow-hidden">
                <Image
                  src={card.image}
                  alt={card.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/55 via-primary/10 to-transparent" />
                <span className="absolute left-5 top-5 rounded-full bg-background/95 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-primary">
                  {card.label}
                </span>
              </div>

              <div className="flex flex-1 items-end justify-between gap-4 p-6">
                <div>
                  <h3 className="font-heading text-lg font-semibold uppercase tracking-[0.08em] text-primary">
                    {card.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{card.description}</p>
                </div>
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-border text-primary transition-colors duration-300 group-hover:border-accent group-hover:bg-accent group-hover:text-white">
                  <ArrowUpRight className="h-4 w-4" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </Container>
    </section>
  );
}
