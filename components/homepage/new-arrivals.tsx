import { homepageNewArrivalSlugs } from "@/data/homepage";
import { getProductsBySlugs } from "@/data/products";
import { Container } from "@/components/ui/container";
import { SectionIntro } from "@/components/homepage/section-intro";
import { ProductCard } from "@/components/product/product-card";
import { MAX_WIDTH } from "@/lib/constants";

export function NewArrivals() {
  const products = getProductsBySlugs(homepageNewArrivalSlugs);

  return (
    <section className="bg-background py-14 md:py-20">
      <Container>
        <SectionIntro
          eyebrow="Just landed"
          title="New Arrivals"
          description="The latest additions to the shelves, added throughout the season."
          linkHref="/new-arrivals"
          linkLabel="All new arrivals"
        />
      </Container>

      <div className="scrollbar-hide snap-x snap-mandatory overflow-x-auto pb-2">
        <div className="mx-auto flex w-full gap-5 px-4 sm:px-6 lg:px-8" style={{ maxWidth: MAX_WIDTH }}>
          {products.map((product) => (
            <div
              key={product.id}
              className="w-[228px] shrink-0 snap-start sm:w-[252px] lg:w-[276px]"
            >
              <ProductCard product={product} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
