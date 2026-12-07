
import { aboutInfo } from "../../data/about";
import { whatsappLink } from "../../data/companyInfo";

const AboutCTA = () => {
  const { closing } = aboutInfo;

  const message =
    "Hello Brian, I would like to enquire about URSA Mabati roofing products.";

  return (
    <section className="bg-brand-900 px-6 py-10 text-white sm:py-12">
      <div className="mx-auto max-w-3xl text-center">
        <p className="text-xs font-bold uppercase tracking-widest text-brand-100 sm:text-sm">
          LET'S DISCUSS YOUR PROJECT
        </p>

        <h2 className="mt-3 text-2xl font-extrabold sm:text-3xl">
          {closing.heading}
        </h2>

        <p className="mx-auto mt-3 max-w-2xl text-sm leading-7 text-brand-100 sm:text-base">
          {closing.description}
        </p>

        <a
          href={`${whatsappLink}?text=${encodeURIComponent(message)}`}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-6 inline-flex items-center justify-center rounded-lg bg-white px-6 py-3 text-sm font-bold text-brand-900 transition hover:bg-brand-50"
        >
          Chat with Brian on WhatsApp
        </a>
      </div>
    </section>
  );
};

export default AboutCTA;
