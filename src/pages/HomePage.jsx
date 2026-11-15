import Container from "../components/common/Container";
import Button from "../components/common/Button";
import SectionHeading from "../components/common/SectionHeading";
import SEO from "../components/common/SEO";

const HomePage = () => {
  return (
    <>
      <SEO
        title="URSA Mabati Kenya - Roofing Products & Prices"
        description="Discover URSA Mabati roofing products in Kenya. Explore roofing profiles, colours and specifications, and request a quotation from Brian Agencies."
        canonical="/"
      />

      <section id="home" className="min-h-screen bg-page py-16">
        <Container>
          <SectionHeading
            eyebrow="Brian Agencies"
            title="Quality Roofing Solutions Across Kenya"
            description="Explore quality roofing products and get assistance choosing the right materials for your project."
            align="center"
          />

          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Button href="/products">Explore Products</Button>

            <Button href="/about" variant="secondary">
              Learn More
            </Button>
          </div>
        </Container>
      </section>
    </>
  );
};

export default HomePage;