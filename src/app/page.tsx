import Hero from "@/components/Hero";
import CategoryShowcase from "@/components/CategoryShowcase";
import FeaturedProducts from "@/components/FeaturedProducts";
import EditorialCampaign from "@/components/EditorialCampaign";
import Testimonials from "@/components/Testimonials";
import RecentlyViewed from "@/components/RecentlyViewed";
import CollectionsShowcase from "@/components/home/CollectionsShowcase";
import GiftFinder from "@/components/home/GiftFinder";
import ServicesStrip from "@/components/home/ServicesStrip";
import DuoBanners from "@/components/home/DuoBanners";
import Craftsmanship from "@/components/home/Craftsmanship";
import SocialGallery from "@/components/home/SocialGallery";
import Newsletter from "@/components/home/Newsletter";

export default function Home() {
  return (
    <>
      <Hero />
      <ServicesStrip />
      <CategoryShowcase />
      <FeaturedProducts />
      <EditorialCampaign />
      <CollectionsShowcase />
      <DuoBanners />
      <GiftFinder />
      <Craftsmanship />
      <Testimonials />
      <RecentlyViewed />
      <SocialGallery />
      <Newsletter />
    </>
  );
}
