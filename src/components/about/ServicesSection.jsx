
import { aboutInfo } from "../../data/about";

const ServicesSection = () => {
  return (
    <section className="bg-white py-20 md:py-24">
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <div className="max-w-2xl">
          <p className="text-sm font-bold uppercase tracking-widest text-brand-700">
            HOW WE HELP
          </p>

          <h2 className="mt-4 text-3xl font-extrabold text-dark md:text-4xl">
            Support for Your Roofing Project
          </h2>

          <p className="mt-5 leading-8 text-muted">
            From exploring products to making an enquiry, Brian Agencies helps
            you take the next step with confidence.
          </p>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {aboutInfo.services.map((service, index) => (
            <article
              key={service.id}
              className="rounded-2xl border border-gray-100 bg-white p-7 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-50 text-lg font-extrabold text-brand-700">
                0{index + 1}
              </div>

              <h3 className="mt-6 text-lg font-bold text-dark">
                {service.title}
              </h3>

              <p className="mt-3 text-sm leading-7 text-muted">
                {service.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
