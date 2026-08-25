import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { homepageBestsellerSlugs } from "@/data/homepage";
import { getBestsellerProducts, getProductsBySlugs } from "@/data/products";
import { Container } from "@/components/ui/container";
import { SectionIntro } from "@/components/homepage/section-intro";
import { ProductCard } from "@/components/product/product-card";
import { StarRating } from "@/components/ui/star-rating";
import { formatPrice } from "@/lib/format";

export function BestSellers() {
  const curated = getProductsBySlugs(homepageBestsellerSlugs);
  const curatedIds = new Set(curated.map((product) => product.id));
  const pool = [...curated, ...getBestsellerProducts().filter((p) => !curatedIds.has(p.id))];

  const [featured, ...others] = pool;
  const rest = others.slice(0, 8);

  if (!featured) return null;

  const featuredPrice = featured.salePrice ?? featured.price;

  return (
    <section className="bg-background py-14 md:py-20">
      <Container>
        <SectionIntro
          eyebrow="Reader favourites"
          title="Best Sellers"
          description="The pieces our customers keep coming back for, led by this season's most-loved find."
          linkHref="/best-sellers"
          linkLabel="All best sellers"
        />

        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4 lg:gap-6">
          <Link
            href={`/product/${featured.slug}`}
            className="group col-span-2 row-span-2 flex flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-sm transition-shadow duration-300 hover:shadow-lg"
          >
            <div className="relative aspect-[4/3] w-full overflow-hidden lg:aspect-auto lg:flex-1">
              <Image
                src={featured.images[0]}
                alt={featured.name}
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <span className="absolute left-4 top-4 rounded-full bg-highlight px-3 py-1 text-[10px] font-bold uppercase tracking-[0.2em] text-highlight-foreground">
                #1 Best Seller
              </span>
            </div>

            <div className="flex flex-col gap-3 p-6 sm:p-7">
              <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-secondary">
                {featured.category}
              </p>
              <h3 className="font-display text-2xl font-medium leading-snug text-primary sm:text-3xl">
                {featured.name}
              </h3>
              <p className="line-clamp-2 max-w-lg text-sm leading-relaxed text-muted-foreground">
                {featured.description}
              </p>
              <StarRating rating={featured.rating} reviews={featured.reviews} />
              <div className="mt-1 flex flex-wrap items-center gap-3">
                <span className="font-heading text-xl font-semibold text-primary">
                  {formatPrice(featuredPrice)}
                </span>
                {featured.salePrice && (
                  <span className="text-sm text-muted-foreground line-through">
                    {formatPrice(featured.price)}
                  </span>
                )}
                <span className="ml-auto inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-accent">
                  View product
                  <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                </span>
              </div>
            </div>
          </Link>

          {rest.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </Container>
    </section>
  );
}
