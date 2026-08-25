import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { featuredCollection, homepageEditSlugs } from "@/data/homepage";
import { getProductsBySlugs } from "@/data/products";
import { Container } from "@/components/ui/container";
import { ProductCard } from "@/components/product/product-card";

export function CardenasEdit() {
  const products = getProductsBySlugs(homepageEditSlugs).slice(0, 4);

  return (
    <section className="border-y border-border bg-card py-14 md:py-20">
      <Container>
        <div className="grid gap-8 lg:grid-cols-12 lg:gap-10">
          <div className="relative overflow-hidden rounded-3xl bg-primary lg:col-span-5">
            <div className="relative aspect-[4/5] w-full lg:aspect-auto lg:h-full lg:min-h-[560px]">
              <Image
                src={featuredCollection.bannerImage}
                alt={featuredCollection.title}
                fill
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/90 via-primary/30 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-7 sm:p-9">
                <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-highlight">
                  The Edit
                </p>
                <h2 className="mt-3 font-display text-3xl font-medium leading-tight text-white sm:text-4xl">
                  {featuredCollection.title}
                </h2>
                <p className="mt-4 max-w-sm text-sm leading-relaxed text-white/80">
                  {featuredCollection.description}
                </p>
                <Link
                  href={`/categories/${featuredCollection.categorySlug}`}
                  className="group mt-6 inline-flex h-11 items-center gap-2 rounded-full bg-accent px-6 text-[11px] font-semibold uppercase tracking-[0.16em] text-white transition-colors hover:bg-accent/90"
                >
                  Shop the edit
                  <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                </Link>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="flex items-end justify-between gap-4 border-b border-border pb-5">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-secondary">
                  Selected this season
                </p>
                <h3 className="mt-2 font-heading text-xl font-semibold uppercase tracking-[0.06em] text-primary">
                  Four pieces worth the shelf space
                </h3>
              </div>
              <Link
                href="/shop"
                className="group hidden shrink-0 items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-secondary transition-colors hover:text-accent sm:inline-flex"
              >
                Shop all
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
            </div>

            <div className="mt-7 grid grid-cols-2 gap-5 lg:gap-6">
              {products.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
