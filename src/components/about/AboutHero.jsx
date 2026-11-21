
import { Link } from "react-router-dom";
import { aboutInfo } from "../../data/about";

const AboutHero = () => {
  const { hero } = aboutInfo;

  return (
    <section className="relative overflow-hidden bg-brand-900 text-white">
      <div className="absolute -right-32 -top-32 h-96 w-96 rounded-full bg-brand-700/30 blur-3xl" />

      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-6 py-20 md:grid-cols-2 md:px-10 md:py-28">
        <div>
          <p className="mb-5 text-sm font-bold uppercase tracking-[0.2em] text-brand-100">
            {hero.eyebrow}
          </p>

          <h1 className="max-w-2xl text-4xl font-extrabold leading-tight md:text-5xl lg:text-6xl">
            {hero.title}
          </h1>

          <p className="mt-6 max-w-xl text-base leading-8 text-green-50/80 md:text-lg">
            {hero.description}
          </p>

          <div className="mt-9 flex flex-wrap gap-4">
            <Link
              to="/contact"
              className="rounded-lg bg-white px-7 py-3.5 font-semibold text-brand-900 transition hover:bg-brand-50"
            >
              Contact Us
            </Link>

            <Link
              to="/products"
              className="rounded-lg border border-white/40 px-7 py-3.5 font-semibold text-white transition hover:bg-white/10"
            >
              Explore Products
            </Link>
          </div>
        </div>

        <div className="relative">
          <div className="aspect-[4/3] overflow-hidden rounded-2xl border border-white/10 bg-brand-800">
            <img
              src="/images/about-roofing.jpg"
              alt="Modern residential roofing project"
              className="h-full w-full object-cover"
              onError={(event) => {
                event.currentTarget.style.display = "none";
              }}
            />
            <div className="flex h-full items-center justify-center p-8 text-center text-sm text-green-100/70">
              Add a genuine roofing project image here
            </div>
          </div>

          <div className="absolute -bottom-6 -left-4 rounded-xl bg-white p-5 shadow-xl sm:left-6">
            <p className="text-3xl font-extrabold text-brand-900">
              {aboutInfo.experience}
            </p>
            <p className="mt-1 text-sm font-medium text-gray-600">
              Sales experience
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutHero;
