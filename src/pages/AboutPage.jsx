
import Container from "../components/common/Container";
import SEO from "../components/common/SEO";

const AboutPage = () => {
  return (
    <>
  <SEO
    title="About Brian - URSA Mabati Sales Representative"
    description="Get to know Brian, an independent URSA Mabati sales representative helping customers explore roofing products and find suitable roofing solutions in Kenya."
    canonical="/about"
  />

    <section className="min-h-screen bg-page py-16">
      <Container>
        <h1 className="text-3xl font-bold text-brand-900">
          About Brian
        </h1>

        <p className="mt-4 text-muted">
          Learn more about Brian and the roofing assistance he provides.
        </p>
      </Container>
    </section>
</>
  
  );
};

export default AboutPage;
