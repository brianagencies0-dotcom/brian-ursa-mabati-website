
import { aboutInfo } from "../../data/about";
import Container from "../common/Container";

const ServicesSection = () => {
  return (
    <section className="bg-white py-10 sm:py-12">
      <Container>
        <div className="max-w-2xl">
          <p className="text-xs font-bold uppercase tracking-widest text-brand-700 sm:text-sm">
            HOW WE HELP
          </p>

          <h2 className="mt-2 text-2xl font-extrabold text-dark sm:text-3xl">
            Support for Your Roofing Project
          </h2>

          <p className="mt-3 text-sm leading-7 text-muted sm:text-base">
            From exploring products to making an enquiry, Brian Agencies helps
            you take the next step with confidence.
          </p>
        </div>

        <div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {aboutInfo.services.map((service, index) => (
            <article
              key={service.id}
              className="rounded-xl border border-brand-100 bg-white p-5 transition duration-300 hover:-translate-y-1 hover:shadow-md sm:p-6"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-brand-50 text-sm font-extrabold text-brand-700">
                {String(index + 1).padStart(2, "0")}
              </div>

              <h3 className="mt-4 text-base font-bold text-dark sm:text-lg">
                {service.title}
              </h3>

              <p className="mt-2 text-sm leading-7 text-muted">
                {service.description}
              </p>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
};

export default ServicesSection;
