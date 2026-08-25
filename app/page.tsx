import { HeroBanner } from "@/components/homepage/hero-banner";
import { HeroSupportCards } from "@/components/homepage/hero-support-cards";
import { ExploreCategories } from "@/components/homepage/explore-categories";
import { CardenasEdit } from "@/components/homepage/cardenas-edit";
import { NewArrivals } from "@/components/homepage/new-arrivals";
import { ShopByLifestyle } from "@/components/homepage/shop-by-lifestyle";
import { BestSellers } from "@/components/homepage/best-sellers";
import { FieldDeals } from "@/components/homepage/deals-of-the-day";
import { CustomerReviews } from "@/components/homepage/customer-reviews";
import { WhyCardenas } from "@/components/homepage/why-cardenas";
import { Newsletter } from "@/components/homepage/newsletter";

export default function HomePage() {
  return (
    <>
      <HeroBanner />
      <HeroSupportCards />
      <ExploreCategories />
      <CardenasEdit />
      <NewArrivals />
      <ShopByLifestyle />
      <BestSellers />
      <FieldDeals />
      <CustomerReviews />
      <WhyCardenas />
      <Newsletter />
    </>
  );
}
