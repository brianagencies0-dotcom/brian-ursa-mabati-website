
import { Link } from "react-router-dom";
import { aboutInfo } from "../../data/about";
import Container from "../common/Container";

const AboutHero = () => {
  const { hero } = aboutInfo;

  return (
    <section className="relative overflow-hidden bg-brand-900 py-8 text-white sm:py-10">
      <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-brand-700/30 blur-3xl" />

      <Container>
        <div className="relative grid items-center gap-8 lg:grid-cols-2 lg:gap-10">

          {/* HERO IMAGE */}
          <div className="order-1">
            <div className="relative">
              <div className="aspect-[4/3] overflow-hidden rounded-xl border border-white/10 bg-brand-800">
                <img
                  src="/images/about/roofing-installation.webp"
                  alt="Construction workers installing roofing materials on a house - illustrative stock photograph"
                  className="h-full w-full object-cover"
                />
              </div>

              <div className="absolute bottom-3 left-3 rounded-md bg-brand-900/80 px-3 py-2">
                <p className="text-xs font-medium text-brand-100">
                  Illustrative roofing photograph
                </p>
              </div>

              <div className="absolute -bottom-5 right-3 rounded-xl bg-white p-4 shadow-xl sm:right-6">
                <p className="text-2xl font-extrabold text-brand-900">
                  {aboutInfo.experience}
                </p>
                <p className="mt-1 text-xs font-medium text-muted">
                  Sales experience
                </p>
              </div>
            </div>
          </div>

          {/* HERO TEXT */}
          <div className="order-2 max-w-xl lg:order-2">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-100 sm:text-sm">
              {hero.eyebrow}
            </p>

            <h1 className="mt-3 text-3xl font-extrabold leading-tight sm:text-4xl lg:text-5xl">
              {hero.title}
            </h1>

            <p className="mt-4 text-sm leading-7 text-brand-100 sm:text-base sm:leading-8">
              {hero.description}
            </p>

            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                to="/contact"
                className="inline-flex rounded-lg bg-white px-5 py-3 text-sm font-bold text-brand-900 transition hover:bg-brand-50"
              >
                Contact Us
              </Link>

              <Link
                to="/products"
                className="inline-flex rounded-lg border border-white/40 px-5 py-3 text-sm font-bold text-white transition hover:bg-white/10"
              >
                Explore Products
              </Link>
            </div>
          </div>

        </div>
      </Container>
    </section>
  );
};

export default AboutHero;
