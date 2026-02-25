import HeroSection from "@/components/sections/HeroSection";
import ProductCategoriesCarousel from "@/components/sections/ProductCategoriesCarousel";
import FeaturedCollection from "@/components/sections/FeaturedCollection";
import FindPerfectDiamond from "@/components/sections/FindPerfectDiamond";
import BusinessInfo from "@/components/sections/BusinessInfo";
import RubyJewellery from "@/components/sections/RubyJewellery";

export default function Home() {
  return (
    <div className="min-h-screen">
      <HeroSection />
      <ProductCategoriesCarousel />
      <FeaturedCollection />
      <FindPerfectDiamond />
      <BusinessInfo />
      <RubyJewellery />
    </div>
  );
}
