
import { aboutInfo } from "../../data/about";
import Container from "../common/Container";

const ExperienceSection = () => {
  const { mission, experience, location } = aboutInfo;

  return (
    <section className="bg-page py-10 sm:py-12">
      <Container>
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-bold uppercase tracking-widest text-brand-700 sm:text-sm">
            EXPERIENCE & COMMITMENT
          </p>

          <h2 className="mt-2 text-2xl font-extrabold text-dark sm:text-3xl">
            {mission.heading}
          </h2>

          <p className="mt-3 text-sm leading-7 text-muted sm:text-base">
            {mission.description}
          </p>
        </div>

        <div className="mt-8 grid gap-4 md:grid-cols-2">

          {/* EXPERIENCE CARD */}
          <article className="rounded-xl border border-brand-100 bg-white p-5 sm:p-6">
            <p className="text-sm font-semibold text-muted">
              Industry sales experience
            </p>

            <p className="mt-2 text-3xl font-extrabold text-brand-700">
              {experience}
            </p>

            <p className="mt-2 text-sm leading-7 text-muted">
              Experience helping customers explore roofing products and make
              informed enquiries.
            </p>
          </article>

          {/* LOCATION CARD */}
          <article className="rounded-xl border border-brand-100 bg-white p-5 sm:p-6">
            <p className="text-sm font-semibold text-muted">
              Business location
            </p>

            <p className="mt-2 text-3xl font-extrabold text-brand-700">
              {location}
            </p>

            <p className="mt-2 text-sm leading-7 text-muted">
              A local point of contact for roofing product enquiries from
              customers across Kenya.
            </p>
          </article>

        </div>
      </Container>
    </section>
  );
};

export default ExperienceSection;
