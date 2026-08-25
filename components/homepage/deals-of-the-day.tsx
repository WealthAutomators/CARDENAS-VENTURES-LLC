import Link from "next/link";
import { ArrowRight, Flame } from "lucide-react";
import { dealsEndTime, homepageDealsSlugs } from "@/data/homepage";
import { getProductsBySlugs } from "@/data/products";
import { Container } from "@/components/ui/container";
import { CountdownTimer } from "@/components/ui/countdown-timer";
import { ProductCard } from "@/components/product/product-card";
import { calculateDiscount } from "@/lib/format";

export function FieldDeals() {
  const deals = getProductsBySlugs(homepageDealsSlugs);
  const bestDiscount = deals.reduce((max, product) => {
    if (!product.salePrice) return max;
    return Math.max(max, calculateDiscount(product.price, product.salePrice));
  }, 0);

  if (deals.length === 0) return null;

  return (
    <section className="bg-primary py-14 text-primary-foreground md:py-20">
      <Container>
        <div className="flex flex-col gap-8 border-b border-white/10 pb-8 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.28em] text-highlight">
              <Flame className="h-4 w-4" />
              Limited window
            </p>
            <h2 className="mt-3 font-display text-3xl font-medium leading-tight text-primary-foreground sm:text-4xl lg:text-[2.75rem]">
              Field Deals
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-primary-foreground/75 sm:text-base">
              Marked-down favourites for home, trail and everywhere between
              {bestDiscount > 0 && (
                <>
                  {" — up to "}
                  <span className="font-semibold text-accent">{bestDiscount}% off</span>
                </>
              )}
              .
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-6">
            <div>
              <p className="mb-2 text-[10px] font-semibold uppercase tracking-[0.24em] text-primary-foreground/60">
                Ends in
              </p>
              <CountdownTimer endTime={dealsEndTime} tone="light" />
            </div>
            <Link
              href="/shop?sale=true"
              className="group inline-flex h-11 items-center gap-2 rounded-full bg-accent px-6 text-[11px] font-semibold uppercase tracking-[0.16em] text-white transition-colors hover:bg-accent/90"
            >
              Shop all deals
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          </div>
        </div>

        <div className="mt-10 grid grid-cols-2 gap-4 lg:grid-cols-3 lg:gap-6 xl:grid-cols-6">
          {deals.map((product) => (
            <div
              key={product.id}
              className="rounded-2xl bg-card p-3 shadow-[0_18px_40px_-28px_rgba(0,0,0,0.7)]"
            >
              <ProductCard product={product} />
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
