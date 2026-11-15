
import Container from "../components/common/Container";
import SEO from "../components/common/SEO";

const ContactPage = () => {
  return (
    <>
  <SEO
    title="Contact Brian - URSA Mabati Enquiries"
    description="Contact Brian Agencies for URSA Mabati product information, roofing enquiries and quotations. Get in touch through WhatsApp."
    canonical="/contact"
  />

  <section className="min-h-screen bg-page py-16">
      <Container>
        <h1 className="text-3xl font-bold text-brand-900">
          Contact Brian
        </h1>

        <p className="mt-4 text-muted">
          Get in touch for product information and roofing quotations.
        </p>
      </Container>
    </section>
</>
  
  );
};

export default ContactPage;
