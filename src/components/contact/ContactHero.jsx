
import { contactInfo } from "../../data/contact";

const ContactHero = () => {
  const { hero, eyebrow } = contactInfo;

  return (
    <section className="relative overflow-hidden bg-brand-900 text-white">
      <div className="absolute -right-24 -top-24 h-80 w-80 rounded-full bg-brand-700/30 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-6 py-20 md:px-10 md:py-28">
        <div className="max-w-3xl">
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-brand-100">
            {eyebrow}
          </p>

          <h1 className="mt-5 text-4xl font-extrabold leading-tight md:text-5xl lg:text-6xl">
            {hero.title}
          </h1>

          <p className="mt-6 max-w-2xl text-base leading-8 text-green-50/80 md:text-lg">
            {hero.description}
          </p>

          <a
            href="#enquiry-form"
            className="mt-9 inline-flex rounded-lg bg-white px-8 py-4 font-bold text-brand-900 transition hover:bg-brand-50"
          >
            Send an Enquiry
          </a>
        </div>
      </div>
    </section>
  );
};

export default ContactHero;
