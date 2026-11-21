
import { contactInfo } from "../../data/contact";

const ContactLocation = () => {
  const { location } = contactInfo;

  return (
    <section className="bg-page py-20">
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-6 md:grid-cols-2 md:px-10">
        <div>
          <p className="text-sm font-bold uppercase tracking-widest text-brand-700">
            WHERE WE ARE
          </p>

          <h2 className="mt-4 text-3xl font-extrabold text-dark md:text-4xl">
            Based in {location.city}
          </h2>

          <p className="mt-5 leading-8 text-muted">
            {location.description}
          </p>

          <div className="mt-7 flex items-center gap-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-100 text-xl">
              📍
            </div>

            <div>
              <p className="font-bold text-dark">
                {location.city}, {location.country}
              </p>

              <p className="mt-1 text-sm text-muted">
                Business location
              </p>
            </div>
          </div>
        </div>

        <div className="flex min-h-72 items-center justify-center rounded-2xl border border-brand-100 bg-brand-50 p-8 text-center">
          <div>
            <div className="text-4xl">📍</div>

            <h3 className="mt-4 text-xl font-bold text-brand-900">
              Brian Agencies
            </h3>

            <p className="mt-2 text-sm text-muted">
              {location.city}, {location.country}
            </p>

            <a
              href="https://www.google.com/maps/search/?api=1&query=Kisumu%2C+Kenya"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-block font-semibold text-brand-700 hover:text-brand-900"
            >
              View Kisumu on Google Maps →
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactLocation;
