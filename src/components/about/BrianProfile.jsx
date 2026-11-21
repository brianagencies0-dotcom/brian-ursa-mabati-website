
import { aboutInfo } from "../../data/about";

const BrianProfile = () => {
  const { introduction, representative, businessName } = aboutInfo;

  return (
    <section className="bg-white py-20 md:py-28">
      <div className="mx-auto grid max-w-7xl items-center gap-14 px-6 md:grid-cols-2 md:px-10">
        <div className="order-2 md:order-1">
          <div className="mb-4 inline-flex rounded-full bg-brand-50 px-4 py-2 text-sm font-semibold text-brand-700">
            GET TO KNOW US
          </div>

          <h2 className="text-3xl font-extrabold text-dark md:text-4xl">
            {introduction.heading}
          </h2>

          <p className="mt-6 leading-8 text-muted">
            {introduction.description}
          </p>

          <p className="mt-4 leading-8 text-muted">
            {introduction.additionalDescription}
          </p>

          <div className="mt-8 border-l-4 border-brand-500 pl-5">
            <p className="font-bold text-dark">{representative}</p>
            <p className="mt-1 text-sm text-muted">
              {businessName} | URSA Mabati Sales Representative
            </p>
          </div>
        </div>

        <div className="order-1 md:order-2">
          <div className="aspect-[4/5] overflow-hidden rounded-2xl bg-brand-50">
            <img
              src="/images/brian-profile.jpg"
              alt="Brian, representative of Brian Agencies"
              className="h-full w-full object-cover"
              onError={(event) => {
                event.currentTarget.style.display = "none";
              }}
            />
            <div className="flex h-full items-center justify-center p-8 text-center text-sm text-brand-700">
              Add Brian's professional portrait here
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BrianProfile;
