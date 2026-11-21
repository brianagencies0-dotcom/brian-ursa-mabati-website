
import SEO from "../components/common/SEO";
import FeaturedProjects from "../sections/home/FeaturedProjects";
import HeroSection from "../sections/home/HeroSection";
import ProductCategories from "../sections/home/ProductCategories";
import TrustStrip from "../sections/home/TrustStrip";
import WhyChooseUs from "../sections/home/WhyChooseUs";

const HomePage = () => {
  return (
    <>
      <SEO
        title="URSA Mabati Kenya - Roofing Products & Prices"
        description="Explore URSA Mabati roofing products in Kenya. Get roofing product guidance and request a quotation from Brian Agencies."
        canonical="/"
      />

      <HeroSection />
      <TrustStrip/>
      <ProductCategories/>
      <WhyChooseUs />
      <FeaturedProjects/>
    </>
  );
};

export default HomePage;
