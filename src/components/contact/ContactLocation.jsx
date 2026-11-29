
import { contactInfo } from "../../data/contact";

const ContactLocation = () => {
  const { location } = contactInfo;

  const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    `${location.city}, ${location.country}`
  )}`;

  return (
    <section className="bg-page py-10 sm:py-12">
      <div className="mx-auto grid max-w-7xl items-center gap-7 px-6 md:grid-cols-2 md:gap-10 md:px-10">
        <div>
          <p className="text-xs font-bold uppercase tracking-widest text-brand-700 sm:text-sm">
            WHERE WE ARE
          </p>

          <h2 className="mt-3 text-2xl font-extrabold leading-tight text-dark sm:text-3xl">
            Based in {location.city}
          </h2>

          <p className="mt-3 text-sm leading-7 text-muted sm:text-base">
            {location.description}
          </p>

          <div className="mt-5 flex items-center gap-3">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-100 text-xl">
              📍
            </div>

            <div>
              <p className="text-sm font-bold text-dark">
                {location.city}, {location.country}
              </p>

              <p className="mt-1 text-xs text-muted">
                Business location
              </p>
            </div>
          </div>
        </div>

        <div className="flex min-h-64 items-center justify-center rounded-xl border border-brand-100 bg-brand-50 p-6 text-center sm:min-h-72">
          <div>
            <div className="text-3xl">📍</div>

            <h3 className="mt-3 text-lg font-bold text-brand-900">
              Brian Agencies
            </h3>

            <p className="mt-2 text-sm text-muted">
              {location.city}, {location.country}
            </p>

            <a
              href={mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-block text-sm font-semibold text-brand-700 transition hover:text-brand-900"
            >
              View on Google Maps →
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactLocation;
