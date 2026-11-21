
import SEO from "../components/common/SEO";

import ContactHero from "../components/contact/ContactHero";
import ContactInfo from "../components/contact/ContactInfo";
import EnquiryForm from "../components/contact/EnquiryForm";
import WhatsAppCTA from "../components/contact/WhatsAppCTA";
import ContactLocation from "../components/contact/ContactLocation";

const ContactPage = () => {
  return (
    <>
      <SEO
        title="Contact Brian Agencies | URSA Mabati Enquiries Kenya"
        description="Contact Brian Agencies for URSA Mabati product information, roofing guidance and quotation enquiries. Based in Kisumu, serving customers across Kenya."
        canonical="/contact"
      />

      <main>
        <ContactHero />
        <ContactInfo />
        <EnquiryForm />
        <ContactLocation />
        <WhatsAppCTA />
      </main>
    </>
  );
};

export default ContactPage;
