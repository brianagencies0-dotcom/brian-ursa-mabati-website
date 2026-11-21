
import { whatsappLink } from "../../data/companyInfo";

const ProductCTA = () => {
  const message =
    "Hello Brian, I have visited your website and would like assistance with URSA Mabati roofing products and a quotation.";

  return (
    <section className="bg-brand-900 px-6 py-20 text-white sm:py-24">
      <div className="mx-auto max-w-4xl text-center">
        <p className="text-sm font-bold uppercase tracking-widest text-green-200">
          NEED HELP WITH YOUR PROJECT?
        </p>

        <h2 className="mt-5 text-3xl font-extrabold sm:text-5xl">
          Let's Find the Right Roofing Option for You.
        </h2>

        <p className="mx-auto mt-6 max-w-2xl leading-8 text-green-50/80">
          Get in touch with Brian for URSA Mabati product information,
          roofing guidance and quotation enquiries.
        </p>

        <a
          href={`${whatsappLink}?text=${encodeURIComponent(message)}`}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-9 inline-flex rounded-lg bg-white px-8 py-4 font-bold text-brand-900 transition hover:bg-brand-50"
        >
          Talk to Brian on WhatsApp →
        </a>
      </div>
    </section>
  );
};

export default ProductCTA;
