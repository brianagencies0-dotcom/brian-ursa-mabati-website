import { Link } from "react-router-dom";
import Container from "../common/Container";

const ProductGuidance = () => {
  const steps = [
    {
      number: "01",
      title: "Explore Your Options",
      description:
        "Browse the available roofing product categories and identify what interests you.",
    },
    {
      number: "02",
      title: "Discuss Your Requirements",
      description:
        "Share your building type, project location and roofing requirements with Brian.",
    },
    {
      number: "03",
      title: "Request a Quotation",
      description:
        "Ask for current product pricing and availability based on your requirements.",
    },
  ];

  return (
    <section className="bg-white py-10 sm:py-12">
      <Container>
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-bold uppercase tracking-widest text-brand-700 sm:text-sm">
            GETTING STARTED
          </p>

          <h2 className="mt-2 text-2xl font-extrabold text-dark sm:text-3xl">
            Finding the Right Roofing Option
          </h2>

          <p className="mt-3 text-sm leading-7 text-muted sm:text-base">
            Not sure which roofing product is suitable for your project?
            Start with these simple steps.
          </p>
        </div>

        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {steps.map((step) => (
            <article
              key={step.number}
              className="rounded-xl border border-brand-100 bg-page p-5 sm:p-6"
            >
              <span className="text-3xl font-extrabold text-brand-500">
                {step.number}
              </span>

              <h3 className="mt-3 text-lg font-bold text-dark">
                {step.title}
              </h3>

              <p className="mt-2 text-sm leading-7 text-muted">
                {step.description}
              </p>
            </article>
          ))}
        </div>

        <div className="mt-7 text-center">
          <Link
            to="/contact"
            className="inline-flex rounded-lg border border-brand-700 px-5 py-3 text-sm font-semibold text-brand-700 transition hover:bg-brand-50"
          >
            Contact Brian for Guidance
          </Link>
        </div>
      </Container>
    </section>
  );
};

export default ProductGuidance;