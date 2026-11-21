
import { companyInfo, whatsappLink } from "../../data/companyInfo";

const ContactInfo = () => {
  return (
    <section className="bg-white py-16">
      <div className="mx-auto grid max-w-7xl gap-6 px-6 md:grid-cols-3 md:px-10">
        <article className="rounded-2xl border border-gray-100 bg-page p-7">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-100 text-xl">
            ☎
          </div>

          <h3 className="mt-5 font-bold text-dark">Call Brian</h3>

          <p className="mt-2 text-sm leading-7 text-muted">
            Speak directly with Brian about your roofing requirements.
          </p>

          <a
            href={`tel:+${companyInfo.phone}`}
            className="mt-5 inline-block font-semibold text-brand-700 hover:text-brand-900"
          >
            +{companyInfo.phone}
          </a>
        </article>

        <article className="rounded-2xl border border-gray-100 bg-page p-7">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-100 text-xl">
            💬
          </div>

          <h3 className="mt-5 font-bold text-dark">WhatsApp</h3>

          <p className="mt-2 text-sm leading-7 text-muted">
            Send a message and make your product or quotation enquiry.
          </p>

          <a
            href={whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-5 inline-block font-semibold text-brand-700 hover:text-brand-900"
          >
            Chat on WhatsApp →
          </a>
        </article>

        <article className="rounded-2xl border border-gray-100 bg-page p-7">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-100 text-xl">
            📍
          </div>

          <h3 className="mt-5 font-bold text-dark">Our Location</h3>

          <p className="mt-2 text-sm leading-7 text-muted">
            Based in Kisumu, Kenya, with enquiries welcomed from across Kenya.
          </p>

          <p className="mt-5 font-semibold text-brand-700">
            Kisumu, Kenya
          </p>
        </article>
      </div>
    </section>
  );
};

export default ContactInfo;
