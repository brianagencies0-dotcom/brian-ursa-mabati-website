
import Container from "../../components/common/Container";
import SectionHeading from "../../components/common/SectionHeading";
import Button from "../../components/common/Button";
import { whatsappLink } from "../../data/companyInfo";

const benefits = [
  {
    number: "01",
    title: "Over 7 Years of Experience",
    description:
      "Benefit from Brian's experience in helping customers explore roofing products and make informed choices.",
  },
  {
    number: "02",
    title: "Personalised Assistance",
    description:
      "Get direct assistance from Brian when making enquiries about URSA Mabati products for your project.",
  },
  {
    number: "03",
    title: "Product Guidance",
    description:
      "Get help understanding available roofing options so you can identify products that suit your building needs.",
  },
  {
    number: "04",
    title: "Serving Customers Across Kenya",
    description:
      "Whether your project is in Kisumu or another part of Kenya, you can reach Brian for product enquiries.",
  },
];

const WhyChooseUs = () => {
  return (
    <section className="bg-white py-20 sm:py-24">
      <Container>
        <div className="grid items-center gap-14 lg:grid-cols-2">
          {/* Left: Introduction */}
          <div>
            <SectionHeading
              eyebrow="Why Brian Agencies"
              title="More than roofing products. Personal guidance you can trust."
              description="Choosing roofing materials is an important part of any building project. Brian Agencies helps customers explore URSA Mabati products and get direct assistance throughout their enquiries."
            />

            <div className="mt-9">
              <Button
                href={whatsappLink}
                variant="whatsapp"
                target="_blank"
                rel="noopener noreferrer"
              >
                Talk to Brian
              </Button>
            </div>
          </div>

          {/* Right: Benefits */}
          <div className="grid gap-4 sm:grid-cols-2">
            {benefits.map((benefit) => (
              <article
                key={benefit.number}
                className="rounded-2xl border border-gray-100 bg-gray-50 p-6 transition hover:border-green-200 hover:bg-green-50/50"
              >
                <span className="text-sm font-bold tracking-widest text-brand-700">
                  {benefit.number}
                </span>

                <h3 className="mt-4 text-lg font-bold text-gray-900">
                  {benefit.title}
                </h3>

                <p className="mt-3 text-sm leading-7 text-gray-600">
                  {benefit.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
};

export default WhyChooseUs;
