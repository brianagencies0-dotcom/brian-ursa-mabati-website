
import { aboutInfo } from "../../data/about";

const ExperienceSection = () => {
  const { mission, experience, location } = aboutInfo;

  return (
    <section className="bg-page py-20 md:py-24">
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-sm font-bold uppercase tracking-widest text-brand-700">
            EXPERIENCE & COMMITMENT
          </p>

          <h2 className="mt-4 text-3xl font-extrabold text-dark md:text-4xl">
            {mission.heading}
          </h2>

          <p className="mt-5 leading-8 text-muted">
            {mission.description}
          </p>
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-2">
          <div className="rounded-2xl border border-gray-100 bg-white p-8 shadow-sm">
            <p className="text-sm font-semibold text-muted">
              Industry sales experience
            </p>
            <p className="mt-3 text-4xl font-extrabold text-brand-700">
              {experience}
            </p>
            <p className="mt-3 leading-7 text-muted">
              Experience helping customers explore roofing products and make
              informed enquiries.
            </p>
          </div>

          <div className="rounded-2xl border border-gray-100 bg-white p-8 shadow-sm">
            <p className="text-sm font-semibold text-muted">
              Business location
            </p>
            <p className="mt-3 text-4xl font-extrabold text-brand-700">
              {location}
            </p>
            <p className="mt-3 leading-7 text-muted">
              A local point of contact for roofing product enquiries from
              customers across Kenya.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ExperienceSection;
