
import { companyInfo, whatsappLink } from "../../data/companyInfo";

const ContactInfo = () => {
  const cards = [
    {
      icon: "☎",
      title: "Call Brian",
      description:
        "Speak directly with Brian about your roofing requirements.",
      action: `+${companyInfo.phone}`,
      href: `tel:+${companyInfo.phone}`,
    },
    {
      icon: "💬",
      title: "WhatsApp",
      description:
        "Send a message and make your product or quotation enquiry.",
      action: "Chat on WhatsApp →",
      href: whatsappLink,
      external: true,
    },
    {
      icon: "📍",
      title: "Our Location",
      description:
        "Based in Kisumu, Kenya, with enquiries welcomed from across Kenya.",
      action: "Kisumu, Kenya",
    },
  ];

  return (
    <section className="bg-white py-10 sm:py-12">
      <div className="mx-auto grid max-w-7xl gap-4 px-6 md:grid-cols-3 md:px-10">
        {cards.map((card) => (
          <article
            key={card.title}
            className="rounded-xl border border-brand-100 bg-page p-5 sm:p-6"
          >
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-100 text-xl">
              {card.icon}
            </div>

            <h3 className="mt-4 text-base font-bold text-dark">
              {card.title}
            </h3>

            <p className="mt-2 text-sm leading-6 text-muted">
              {card.description}
            </p>

            {card.href ? (
              <a
                href={card.href}
                target={card.external ? "_blank" : undefined}
                rel={card.external ? "noopener noreferrer" : undefined}
                className="mt-4 inline-block text-sm font-semibold text-brand-700 transition hover:text-brand-900"
              >
                {card.action}
              </a>
            ) : (
              <p className="mt-4 text-sm font-semibold text-brand-700">
                {card.action}
              </p>
            )}
          </article>
        ))}
      </div>
    </section>
  );
};

export default ContactInfo;
