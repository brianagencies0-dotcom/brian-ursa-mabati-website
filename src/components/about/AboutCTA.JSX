
import { aboutInfo } from "../../data/about";
import { whatsappLink } from "../../data/companyInfo";

const AboutCTA = () => {
  const { closing } = aboutInfo;

  return (
    <section className="bg-brand-900 px-6 py-20 text-white md:px-10 md:py-24">
      <div className="mx-auto max-w-4xl text-center">
        <p className="text-sm font-bold uppercase tracking-widest text-brand-100">
          LET'S DISCUSS YOUR PROJECT
        </p>

        <h2 className="mt-5 text-3xl font-extrabold md:text-5xl">
          {closing.heading}
        </h2>

        <p className="mx-auto mt-6 max-w-2xl leading-8 text-green-50/80">
          {closing.description}
        </p>

        <a
          href={`${whatsappLink}?text=${encodeURIComponent(
            "Hello Brian, I would like to enquire about URSA Mabati roofing products."
          )}`}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-9 inline-flex items-center justify-center rounded-lg bg-white px-8 py-4 font-bold text-brand-900 transition hover:bg-brand-50"
        >
          Chat with Brian on WhatsApp
        </a>
      </div>
    </section>
  );
};

export default AboutCTA;
