
import Container from "../../components/common/Container";
import Button from "../../components/common/Button";
import { whatsappLink } from "../../data/companyInfo";

const HeroSection = () => {
  return (
    <section className="relative overflow-hidden bg-[#123D2A] py-20 text-white sm:py-28">
      <div className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full bg-green-500/10 blur-3xl" />

      <Container>
        <div className="grid items-center gap-14 lg:grid-cols-2">
          <div className="relative z-10">
            <span className="inline-flex rounded-full border border-green-300/30 bg-green-400/10 px-4 py-2 text-xs font-semibold uppercase tracking-widest text-green-200">
              URSA Mabati Sales Representative
            </span>

            <h1 className="mt-7 max-w-2xl text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
              Build with confidence.
              <span className="block text-green-300">
                Roof with quality.
              </span>
            </h1>

            <p className="mt-6 max-w-xl text-base leading-8 text-green-50/80 sm:text-lg">
              Explore URSA Mabati roofing products and get
              professional guidance from Brian to help you
              find suitable roofing materials for your project.
            </p>

            <div className="mt-9 flex flex-wrap gap-4">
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

            <p className="mt-8 text-sm text-green-100/70">
              Serving customers across Kenya
            </p>
          </div>

          {/* Temporary visual area — replace with real roofing photography later */}
          <div className="relative">
            <div className="absolute -inset-4 rounded-3xl bg-green-400/10 blur-2xl" />

            <div className="relative flex min-h-[340px] flex-col justify-between overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-green-800 to-slate-900 p-7 sm:min-h-[430px] sm:p-10">
              <div className="absolute -right-16 -top-16 h-64 w-64 rounded-full border border-white/10" />
              <div className="absolute -right-8 -top-8 h-48 w-48 rounded-full border border-white/10" />

              <div className="relative">
                <p className="text-sm font-semibold uppercase tracking-widest text-green-300">
                  Roofing solutions
                </p>

                <h2 className="mt-3 max-w-sm text-3xl font-bold leading-tight sm:text-4xl">
                  The right roofing starts with the right choice.
                </h2>
              </div>

              <div className="relative mt-12 rounded-2xl border border-white/10 bg-white/10 p-5 backdrop-blur-sm">
                <p className="text-sm text-green-100">
                  Need help choosing your roofing materials?
                </p>
                <p className="mt-2 text-xl font-bold">
                  Let's talk about your project.
                </p>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
};

export default HeroSection;
