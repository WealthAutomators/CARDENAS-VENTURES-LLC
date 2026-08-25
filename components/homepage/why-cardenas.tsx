import { Compass, ShoppingBag, Sparkles, Tag } from "lucide-react";
import { aboutSection, features } from "@/data/homepage";
import { Container } from "@/components/ui/container";
import { SectionIntro } from "@/components/homepage/section-intro";

const iconMap = {
  compass: Compass,
  tag: Tag,
  bag: ShoppingBag,
  spark: Sparkles,
};

export function WhyCardenas() {
  return (
    <section className="border-y border-border bg-card py-14 md:py-20">
      <Container>
        <SectionIntro
          eyebrow="Why Cardenas"
          title={aboutSection.title}
          description={aboutSection.description}
          linkHref={aboutSection.buttonLink}
          linkLabel={aboutSection.buttonText}
        />

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((feature, index) => {
            const Icon = iconMap[feature.icon as keyof typeof iconMap] ?? Compass;

            return (
              <div
                key={feature.id}
                className="group relative flex flex-col rounded-2xl border border-border bg-background p-7 transition-colors duration-300 hover:border-secondary/40"
              >
                <span className="absolute right-6 top-6 font-heading text-xs font-semibold tracking-[0.18em] text-border">
                  0{index + 1}
                </span>
                <span className="flex h-12 w-12 items-center justify-center rounded-full bg-secondary/10 text-secondary transition-colors duration-300 group-hover:bg-accent group-hover:text-white">
                  <Icon className="h-5 w-5" />
                </span>
                <h3 className="mt-6 font-heading text-base font-semibold uppercase tracking-[0.08em] text-primary">
                  {feature.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
