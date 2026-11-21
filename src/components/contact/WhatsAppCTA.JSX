
import { whatsappLink } from "../../data/companyInfo";
import { contactInfo } from "../../data/contact";

const WhatsAppCTA = () => {
  return (
    <section className="bg-white px-6 py-20 md:px-10">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-8 rounded-3xl bg-brand-50 p-8 md:flex-row md:p-12">
        <div className="max-w-2xl">
          <p className="text-sm font-bold uppercase tracking-widest text-brand-700">
            QUICK ASSISTANCE
          </p>

          <h2 className="mt-4 text-3xl font-extrabold text-dark">
            Have a Quick Question?
          </h2>

          <p className="mt-4 leading-8 text-muted">
            {contactInfo.whatsappMessage}
          </p>
        </div>

        <a
          href={`${whatsappLink}?text=${encodeURIComponent(
            contactInfo.whatsappMessage
          )}`}
          target="_blank"
          rel="noopener noreferrer"
          className="shrink-0 rounded-lg bg-brand-700 px-8 py-4 font-bold text-white transition hover:bg-brand-900"
        >
          Message Brian →
        </a>
      </div>
    </section>
  );
};

export default WhatsAppCTA;
