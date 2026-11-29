import Container from "../../components/common/Container";
import SectionHeading from "../../components/common/SectionHeading";
import Button from "../../components/common/Button";
import { whatsappLink } from "../../data/companyInfo";

const trustPoints = [
  {
    value: "7+ Years",
    label: "Sales experience",
  },
  {
    value: "URSA Mabati",
    label: "Roofing products",
  },
  {
    value: "Across Kenya",
    label: "Customer service",
  },
  {
    value: "Personal Support",
    label: "Guidance from Brian",
  },
];

const benefits = [
  {
    number: "01",
    title: "Experienced Guidance",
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
    title: "Product Information",
    description:
      "Understand available roofing options and identify products that suit your building requirements.",
  },
  {
    number: "04",
    title: "Customer Support Across Kenya",
    description:
      "Whether your project is in Kisumu or another part of Kenya, you can reach Brian for product enquiries.",
  },
];

const WhyChooseUs = () => {
  return (
    <section className="bg-white py-10 sm:py-12">
      <Container>
        {/* Trust indicators */}
        <div className="grid grid-cols-2 gap-5 border-b border-brand-100 pb-8 sm:grid-cols-4 sm:gap-4">
          {trustPoints.map((point) => (
            <div key={point.label} className="text-center">
              <h3 className="font-heading text-base font-extrabold text-brand-900 sm:text-lg">
                {point.value}
              </h3>

              <p className="mt-1 text-xs font-medium text-muted sm:text-sm">
                {point.label}
              </p>
            </div>
          ))}
        </div>

        {/* Main benefits */}
        <div className="mt-9 grid items-center gap-7 lg:grid-cols-2 lg:gap-10">
          <div>
            <SectionHeading
              eyebrow="Why Brian Agencies"
              title="More than roofing products. Personal guidance you can trust."
              description="Choosing roofing materials is an important part of any building project. Brian Agencies helps customers explore URSA Mabati products and get direct assistance throughout their enquiries."
            />

            <div className="mt-6">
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

          <div className="grid gap-4 sm:grid-cols-2">
            {benefits.map((benefit) => (
              <article
                key={benefit.number}
                className="rounded-xl border border-brand-100 bg-page p-5 transition duration-300 hover:border-brand-500/40 hover:bg-brand-50"
              >
                <span className="text-sm font-bold tracking-widest text-brand-700">
                  {benefit.number}
                </span>

                <h3 className="mt-3 font-heading text-lg font-bold text-dark">
                  {benefit.title}
                </h3>

                <p className="mt-2 text-sm leading-6 text-muted">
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