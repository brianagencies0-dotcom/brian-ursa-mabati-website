
import { contactInfo } from "../../data/contact";

const ContactHero = () => {
  const { hero, eyebrow } = contactInfo;

  return (
    <section className="relative overflow-hidden bg-brand-900 text-white">
      <div className="absolute -right-24 -top-24 h-72 w-72 rounded-full bg-brand-700/30 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-6 py-8 sm:py-10 md:px-10">
        <div className="max-w-3xl">
          <p className="text-xs font-bold uppercase tracking-widest text-brand-100 sm:text-sm">
            {eyebrow}
          </p>

          <h1 className="mt-3 text-3xl font-extrabold leading-tight sm:text-4xl lg:text-5xl">
            {hero.title}
          </h1>

          <p className="mt-4 max-w-2xl text-sm leading-7 text-brand-100 sm:text-base">
            {hero.description}
          </p>

          <a
            href="#enquiry-form"
            className="mt-6 inline-flex rounded-lg bg-white px-6 py-3 text-sm font-bold text-brand-900 transition hover:bg-brand-50"
          >
            Send an Enquiry
          </a>
        </div>
      </div>
    </section>
  );
};

export default ContactHero;
