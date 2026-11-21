
import { Link } from "react-router-dom";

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
    <section className="bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-sm font-bold uppercase tracking-widest text-brand-700">
            GETTING STARTED
          </p>

          <h2 className="mt-4 text-3xl font-extrabold text-gray-900 sm:text-4xl">
            Finding the Right Roofing Option
          </h2>

          <p className="mt-5 leading-8 text-muted">
            Not sure which roofing product is suitable for your project?
            Start with these simple steps.
          </p>
        </div>

        <div className="mt-14 grid gap-7 md:grid-cols-3">
          {steps.map((step) => (
            <article
              key={step.number}
              className="rounded-2xl border border-gray-100 bg-page p-8"
            >
              <span className="text-4xl font-extrabold text-brand-200">
                {step.number}
              </span>

              <h3 className="mt-5 text-xl font-bold text-gray-900">
                {step.title}
              </h3>

              <p className="mt-3 text-sm leading-7 text-muted">
                {step.description}
              </p>
            </article>
          ))}
        </div>

        <div className="mt-10 text-center">
          <Link
            to="/contact"
            className="inline-flex rounded-lg border border-brand-700 px-7 py-3.5 font-semibold text-brand-800 transition hover:bg-brand-50"
          >
            Contact Brian for Guidance →
          </Link>
        </div>
      </div>
    </section>
  );
};

export default ProductGuidance;
