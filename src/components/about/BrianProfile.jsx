
import { aboutInfo } from "../../data/about";
import Container from "../common/Container";

const BrianProfile = () => {
  const { introduction, representative, businessName } = aboutInfo;

  return (
    <section className="bg-white py-10 sm:py-12">
      <Container>
        <div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-10">

          {/* PROFILE IMAGE */}
          <div className="order-1">
            <div className="relative mx-auto max-w-md">
              <div className="aspect-[4/4] overflow-hidden rounded-xl bg-brand-50">
                <img
                  src="/images/about/brian-profile-placeholder.webp"
                  alt="Temporary stock portrait representing a business profile - replace with Brian's actual photograph"
                  className="h-full w-full object-cover"
                />
              </div>

              <div className="absolute bottom-3 left-3 rounded-md bg-brand-900/85 px-3 py-2">
                <p className="text-xs font-medium text-white">
                  Temporary stock portrait
                </p>
              </div>
            </div>
          </div>

          {/* PROFILE CONTENT */}
          <div className="order-2">
            <span className="inline-flex rounded-full bg-brand-50 px-3 py-1.5 text-xs font-bold text-brand-700">
              GET TO KNOW US
            </span>

            <h2 className="mt-3 text-2xl font-extrabold text-dark sm:text-3xl">
              {introduction.heading}
            </h2>

            <p className="mt-4 text-sm leading-7 text-muted sm:text-base">
              {introduction.description}
            </p>

            <p className="mt-3 text-sm leading-7 text-muted sm:text-base">
              {introduction.additionalDescription}
            </p>

            <div className="mt-6 border-l-4 border-brand-500 pl-4">
              <p className="font-bold text-dark">
                {representative}
              </p>

              <p className="mt-1 text-sm text-muted">
                {businessName} | URSA Mabati Sales Representative
              </p>
            </div>
          </div>

        </div>
      </Container>
    </section>
  );
};

export default BrianProfile;
