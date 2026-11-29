import { whatsappLink } from "../../data/companyInfo";

const ProductCTA = () => {
  const message =
    "Hello Brian, I have visited your website and would like assistance with URSA Mabati roofing products and a quotation.";

  return (
    <section className="bg-brand-900 px-6 py-10 text-white sm:py-12">
      <div className="mx-auto max-w-3xl text-center">
        <p className="text-xs font-bold uppercase tracking-widest text-brand-100 sm:text-sm">
          NEED HELP WITH YOUR PROJECT?
        </p>

        <h2 className="mt-3 text-2xl font-extrabold sm:text-3xl">
          Let's Find the Right Roofing Option for You.
        </h2>

        <p className="mx-auto mt-3 max-w-2xl text-sm leading-7 text-brand-100 sm:text-base">
          Get in touch with Brian for URSA Mabati product information,
          roofing guidance and quotation enquiries.
        </p>

        <a
          href={`${whatsappLink}?text=${encodeURIComponent(message)}`}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-6 inline-flex rounded-lg bg-white px-6 py-3 text-sm font-bold text-brand-900 transition hover:bg-brand-50"
        >
          Talk to Brian on WhatsApp
        </a>
      </div>
    </section>
  );
};

export default ProductCTA;