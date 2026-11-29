
import { whatsappLink } from "../../data/companyInfo";
import { contactInfo } from "../../data/contact";

const WhatsAppCTA = () => {
  const whatsappUrl = `${whatsappLink}?text=${encodeURIComponent(
    contactInfo.whatsappMessage
  )}`;

  return (
    <section className="bg-white px-6 py-10 sm:py-12 md:px-10">
      <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-5 rounded-2xl bg-brand-50 p-6 sm:p-8 md:flex-row md:items-center md:gap-8">
        <div className="max-w-2xl">
          <p className="text-xs font-bold uppercase tracking-widest text-brand-700 sm:text-sm">
            QUICK ASSISTANCE
          </p>

          <h2 className="mt-3 text-2xl font-extrabold text-dark sm:text-3xl">
            Have a Quick Question?
          </h2>

          <p className="mt-3 text-sm leading-7 text-muted sm:text-base">
            {contactInfo.whatsappMessage}
          </p>
        </div>

        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="shrink-0 rounded-lg bg-brand-700 px-6 py-3 text-sm font-bold text-white transition hover:bg-brand-900"
        >
          Message Brian →
        </a>
      </div>
    </section>
  );
};

export default WhatsAppCTA;
