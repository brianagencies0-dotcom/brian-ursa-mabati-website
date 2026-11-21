
import { useState } from "react";

const faqs = [
  {
    question: "How can I get URSA Mabati product prices?",
    answer:
      "Contact Brian with the product you are interested in and your project requirements to request current pricing information.",
  },
  {
    question: "Can I enquire about different roofing profiles?",
    answer:
      "Yes. You can enquire about box profile, corrugated, tile profile, stone-coated roofing and available accessories.",
  },
  {
    question: "Can Brian help me choose roofing materials?",
    answer:
      "You can discuss your building type and roofing requirements with Brian to explore available product options.",
  },
  {
    question: "Do you handle enquiries outside Kisumu?",
    answer:
      "Yes. Brian Agencies welcomes enquiries from customers across Kenya. Contact Brian to discuss your project location and arrangements.",
  },
  {
    question: "How do I request a quotation?",
    answer:
      "Use the WhatsApp enquiry button or the contact page to share your requirements and request a quotation.",
  },
];

const ProductFAQ = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <section className="bg-page py-20 sm:py-24">
      <div className="mx-auto max-w-4xl px-6 md:px-10">
        <div className="text-center">
          <p className="text-sm font-bold uppercase tracking-widest text-brand-700">
            COMMON QUESTIONS
          </p>

          <h2 className="mt-4 text-3xl font-extrabold text-gray-900 sm:text-4xl">
            Frequently Asked Questions
          </h2>

          <p className="mt-5 leading-8 text-muted">
            Find answers to common questions about our roofing product
            enquiries.
          </p>
        </div>

        <div className="mt-12 space-y-4">
          {faqs.map((faq, index) => {
            const isOpen = activeIndex === index;

            return (
              <article
                key={faq.question}
                className="overflow-hidden rounded-xl border border-gray-200 bg-white"
              >
                <button
                  type="button"
                  onClick={() =>
                    setActiveIndex(isOpen ? -1 : index)
                  }
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-5 p-5 text-left sm:p-6"
                >
                  <span className="font-bold text-gray-900">
                    {faq.question}
                  </span>

                  <span className="shrink-0 text-xl font-semibold text-brand-700">
                    {isOpen ? "−" : "+"}
                  </span>
                </button>

                {isOpen && (
                  <div className="border-t border-gray-100 px-5 py-5 text-sm leading-7 text-muted sm:px-6">
                    {faq.answer}
                  </div>
                )}
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default ProductFAQ;
