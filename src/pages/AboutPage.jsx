
import SEO from "../components/common/SEO";

import AboutHero from "../components/about/AboutHero";
import BrianProfile from "../components/about/BrianProfile";
import ExperienceSection from "../components/about/ExperienceSection";
import ServicesSection from "../components/about/ServicesSection";
import AboutCTA from "../components/about/AboutCTA";

const AboutPage = () => {
  return (
    <>
      <SEO
        title="About Brian Agencies | URSA Mabati Kenya"
        description="Get to know Brian Agencies, a URSA Mabati sales representative based in Kisumu, Kenya. Explore roofing products and get helpful guidance for your project."
        canonical="/about"
      />

      <main>
        <AboutHero />
        <BrianProfile />
        <ExperienceSection />
        <ServicesSection />
        <AboutCTA />
      </main>
    </>
  );
};

export default AboutPage;
