
import Container from "../components/common/Container";
import Button from "../components/common/Button";
import SectionHeading from "../components/common/SectionHeading";

const HomePage = () => {
  return (
    <section
      id="home"
      className="min-h-screen bg-page py-16"
    >
      <Container>
        <SectionHeading
          eyebrow="Brian Agencies"
          title="Quality Roofing Solutions Across Kenya"
          description="Explore quality roofing products and get assistance choosing the right materials for your project."
          align="center"
        />

        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <Button href="/products">
            Explore Products
          </Button>

          <Button href="/about" variant="secondary">
            Learn More
          </Button>

          <Button
            variant="whatsapp"
            href="https://wa.me/2547XXXXXXXX"
            target="_blank"
            rel="noopener noreferrer"
          >
            Request a Quotation
          </Button>
        </div>
      </Container>
    </section>
  );
};

export default HomePage;
