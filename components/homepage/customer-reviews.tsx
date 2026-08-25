import Image from "next/image";
import { Quote } from "lucide-react";
import { testimonials } from "@/data/testimonials";
import { Container } from "@/components/ui/container";
import { SectionIntro } from "@/components/homepage/section-intro";
import { StarRating } from "@/components/ui/star-rating";

export function CustomerReviews() {
  const [featured, ...rest] = testimonials;
  const grid = rest.slice(0, 4);
  const averageRating =
    testimonials.reduce((sum, t) => sum + t.rating, 0) / (testimonials.length || 1);

  if (!featured) return null;

  return (
    <section className="bg-background py-14 md:py-20">
      <Container>
        <SectionIntro
          eyebrow={`${averageRating.toFixed(1)} average from ${testimonials.length} reviews`}
          title="Customer Reviews"
          description="What people say once the box is open and the product is in daily use."
        />

        <div className="grid gap-5 lg:grid-cols-3">
          <figure className="relative flex flex-col justify-between overflow-hidden rounded-3xl bg-secondary p-8 text-white sm:p-10 lg:col-span-2">
            <Quote className="absolute -right-4 -top-4 h-32 w-32 text-white/10" aria-hidden />
            <div className="relative">
              <StarRating rating={featured.rating} showCount={false} size="md" />
              <blockquote className="mt-6 font-display text-2xl font-medium leading-snug sm:text-3xl lg:text-[2.15rem]">
                &ldquo;{featured.text}&rdquo;
              </blockquote>
            </div>
            <figcaption className="relative mt-8 flex items-center gap-4">
              <span className="relative h-12 w-12 overflow-hidden rounded-full border border-white/30">
                <Image
                  src="/reviews/review-1.jpg"
                  alt={featured.name}
                  fill
                  sizes="48px"
                  className="object-cover"
                />
              </span>
              <span>
                <span className="block font-heading text-sm font-semibold uppercase tracking-[0.12em]">
                  {featured.name}
                </span>
                <span className="block text-xs text-white/70">{featured.location}</span>
              </span>
              <span className="ml-auto hidden rounded-full bg-white/15 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] sm:inline-block">
                Verified buyer
              </span>
            </figcaption>
          </figure>

          {grid.map((testimonial) => (
            <figure
              key={testimonial.id}
              className="flex flex-col rounded-2xl border border-border bg-card p-6 shadow-sm transition-shadow duration-300 hover:shadow-md"
            >
              <StarRating rating={testimonial.rating} showCount={false} size="sm" />
              <blockquote className="mt-4 flex-1 text-sm leading-relaxed text-foreground/85">
                &ldquo;{testimonial.text}&rdquo;
              </blockquote>
              <figcaption className="mt-5 border-t border-border pt-4">
                <span className="block font-heading text-[13px] font-semibold uppercase tracking-[0.1em] text-primary">
                  {testimonial.name}
                </span>
                <span className="block text-xs text-muted-foreground">{testimonial.location}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </Container>
    </section>
  );
}
