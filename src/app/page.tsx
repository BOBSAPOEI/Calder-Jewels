import Hero from "@/components/Hero";
import CategoryShowcase from "@/components/CategoryShowcase";
import FeaturedProducts from "@/components/FeaturedProducts";
import BrandStory from "@/components/BrandStory";
import Testimonials from "@/components/Testimonials";
import EditorialCampaign from "@/components/EditorialCampaign";
import CuratedEdit from "@/components/CuratedEdit";

export default function Home() {
  return (
    <>
      <Hero />
      <CategoryShowcase />
      <EditorialCampaign />
      <FeaturedProducts />
      <CuratedEdit />
      <BrandStory />
      <Testimonials />
    </>
  );
}
