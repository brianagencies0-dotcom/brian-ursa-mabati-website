import { useEffect, useState } from "react";
import Container from "../../components/common/Container";
import Button from "../../components/common/Button";
import { whatsappLink } from "../../data/companyInfo";

const heroSlides = [
  {
    id: "box-profile",
    image: "/images/products/ursa-mabati-box-profile-roofing-sheets.webp",
    alt: "URSA Mabati Box Profile roofing sheets",
    label: "Quality roofing products",
    title: "Explore different roofing profiles.",
  },
  {
    id: "completed-house",
    image: "/images/hero/roofed-house-kenya.webp",
    alt: "Completed residential house with visible metal roofing",
    label: "Your dream building",
    title: "Give your building the roof it deserves.",
  },
  {
    id: "manufacturing",
    image: "/images/hero/roofing-sheet-manufacturing.webp",
    alt: "Workers operating machinery during metal roofing sheet production",
    label: "Roofing production",
    title: "Discover how roofing sheets are made.",
  },
];

const HeroSection = () => {
  const [activeSlide, setActiveSlide] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveSlide((current) => (current + 1) % heroSlides.length);
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative overflow-hidden bg-brand-900 py-8 text-white sm:py-10">
      <div className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full bg-brand-500/10 blur-3xl" />

      <Container>
        <div className="grid items-center gap-7 lg:grid-cols-2 lg:gap-10">

          {/* Hero image: first on mobile */}
          <div className="relative order-1 lg:order-2">
            <div className="absolute -inset-2 rounded-3xl bg-brand-500/10 blur-2xl" />

            <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-dark shadow-xl">
              <div className="relative aspect-[16/11] w-full sm:aspect-[16/10]">

                {heroSlides.map((slide, index) => (
                  <img
                    key={slide.id}
                    src={slide.image}
                    alt={slide.alt}
                    loading={index === 0 ? "eager" : "lazy"}
                    fetchPriority={index === 0 ? "high" : "auto"}
                    decoding="async"
                    className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-1000 ${
                      activeSlide === index
                        ? "opacity-100"
                        : "opacity-0"
                    }`}
                  />
                ))}

                <div className="absolute inset-0 bg-gradient-to-t from-dark/80 via-dark/10 to-transparent" />

                <div className="absolute bottom-0 left-0 right-0 p-5 sm:p-6">
                  <p className="text-xs font-bold uppercase tracking-widest text-brand-100">
                    {heroSlides[activeSlide].label}
                  </p>

                  <h2 className="mt-2 max-w-md text-2xl font-extrabold leading-tight text-white sm:text-3xl">
                    {heroSlides[activeSlide].title}
                  </h2>
                </div>
              </div>

              {/* Carousel navigation */}
              <div className="flex items-center justify-between bg-brand-900 px-5 py-3">
                <p className="text-xs font-medium text-brand-100/80">
                  Roofing solutions by Brian Agencies
                </p>

                <div className="flex items-center gap-2">
                  {heroSlides.map((slide, index) => (
                    <button
                      key={slide.id}
                      type="button"
                      onClick={() => setActiveSlide(index)}
                      aria-label={`Show image ${index + 1}`}
                      aria-pressed={activeSlide === index}
                      className={`h-2.5 rounded-full transition-all duration-300 ${
                        activeSlide === index
                          ? "w-7 bg-brand-500"
                          : "w-2.5 bg-white/40 hover:bg-white/70"
                      }`}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Hero text: second on mobile */}
          <div className="relative z-10 order-2 lg:order-1">
            <span className="inline-flex rounded-full border border-brand-100/30 bg-brand-500/10 px-3 py-2 text-xs font-semibold uppercase tracking-widest text-brand-100">
              URSA Mabati Sales Representative
            </span>

            <h1 className="mt-4 max-w-2xl font-heading text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
              Build with confidence.
              <span className="block text-brand-100">
                Roof with quality.
              </span>
            </h1>

            <p className="mt-4 max-w-xl text-base leading-7 text-brand-50/90 sm:text-lg">
              Explore URSA Mabati roofing products and get professional
              guidance from Brian to help you find suitable roofing
              materials for your project.
            </p>

            <div className="mt-6 flex flex-wrap gap-3">
              <Button href="/products">
                Explore Products
              </Button>

              <Button
                href={whatsappLink}
                variant="whatsapp"
                target="_blank"
                rel="noopener noreferrer"
              >
                Talk to Brian
              </Button>
            </div>

            <p className="mt-4 text-sm text-brand-100/80">
              Serving customers across Kenya
            </p>
          </div>
        </div>
      </Container>
    </section>
  );
};

export default HeroSection;