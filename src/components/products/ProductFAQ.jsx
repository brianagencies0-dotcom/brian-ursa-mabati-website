import { useState } from "react";
import Container from "../common/Container";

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
    <section className="bg-page py-10 sm:py-12">
      <Container>
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-bold uppercase tracking-widest text-brand-700 sm:text-sm">
            COMMON QUESTIONS
          </p>

          <h2 className="mt-2 text-2xl font-extrabold text-dark sm:text-3xl">
            Frequently Asked Questions
          </h2>

          <p className="mt-3 text-sm leading-7 text-muted sm:text-base">
            Find answers to common questions about our roofing product
            enquiries.
          </p>
        </div>

        <div className="mx-auto mt-7 max-w-3xl space-y-3">
          {faqs.map((faq, index) => {
            const isOpen = activeIndex === index;

            return (
              <article
                key={faq.question}
                className="overflow-hidden rounded-xl border border-brand-100 bg-white"
              >
                <button
                  type="button"
                  onClick={() => setActiveIndex(isOpen ? -1 : index)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-4 p-4 text-left sm:p-5"
                >
                  <span className="text-sm font-bold text-dark sm:text-base">
                    {faq.question}
                  </span>

                  <span
                    aria-hidden="true"
                    className="shrink-0 text-xl font-semibold text-brand-700"
                  >
                    {isOpen ? "−" : "+"}
                  </span>
                </button>

                {isOpen && (
                  <div className="border-t border-brand-100 px-4 py-4 text-sm leading-7 text-muted sm:px-5">
                    {faq.answer}
                  </div>
                )}
              </article>
            );
          })}
        </div>
      </Container>
    </section>
  );
};

export default ProductFAQ;