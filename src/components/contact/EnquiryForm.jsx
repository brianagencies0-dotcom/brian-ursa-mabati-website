
import { useState } from "react";
import { whatsappLink } from "../../data/companyInfo";
import { contactInfo } from "../../data/contact";

const initialForm = {
  name: "",
  phone: "",
  location: "",
  enquiryType: "",
  product: "",
  message: "",
};

const EnquiryForm = () => {
  const [formData, setFormData] = useState(initialForm);

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    const message = `
Hello Brian, I would like to make a roofing enquiry.

CUSTOMER DETAILS
Name: ${formData.name}
Phone: ${formData.phone}
Location: ${formData.location}

ENQUIRY DETAILS
Enquiry type: ${formData.enquiryType}
Product: ${formData.product || "Not specified"}

Message:
${formData.message || "No additional message."}
    `.trim();

    const url = `${whatsappLink}?text=${encodeURIComponent(message)}`;

    window.open(url, "_blank", "noopener,noreferrer");
  };

  const inputClasses =
    "mt-2 w-full rounded-lg border border-brand-100 bg-white px-3.5 py-3 text-sm text-dark outline-none transition placeholder:text-muted/70 focus:border-brand-500 focus:ring-2 focus:ring-brand-100";

  const labelClasses = "text-sm font-semibold text-dark";

  return (
    <section id="enquiry-form" className="bg-page py-10 sm:py-12">
      <div className="mx-auto grid max-w-7xl items-start gap-8 px-6 md:grid-cols-2 md:gap-10 md:px-10">

        {/* Enquiry introduction */}
        <div className="md:sticky md:top-24">
          <p className="text-xs font-bold uppercase tracking-widest text-brand-700 sm:text-sm">
            SEND AN ENQUIRY
          </p>

          <h2 className="mt-3 text-2xl font-extrabold leading-tight text-dark sm:text-3xl">
            Tell Us About Your Roofing Needs
          </h2>

          <p className="mt-3 text-sm leading-7 text-muted sm:text-base">
            Complete the form with your details and roofing requirements.
            Your enquiry will be prepared as a WhatsApp message for Brian.
          </p>

          <div className="mt-6 rounded-xl bg-brand-900 p-5 text-white sm:p-6">
            <h3 className="text-lg font-bold">
              Prefer a direct conversation?
            </h3>

            <p className="mt-2 text-sm leading-6 text-brand-100">
              You can also contact Brian directly through WhatsApp.
            </p>

            <a
              href={whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex rounded-lg bg-white px-5 py-3 text-sm font-semibold text-brand-900 transition hover:bg-brand-50"
            >
              Chat with Brian →
            </a>
          </div>
        </div>

        {/* Customer enquiry form */}
        <form
          onSubmit={handleSubmit}
          className="rounded-xl border border-brand-100 bg-white p-5 shadow-sm sm:p-7"
        >
          <h3 className="text-xl font-bold text-dark sm:text-2xl">
            Customer Enquiry Form
          </h3>

          <p className="mt-1 text-xs text-muted sm:text-sm">
            Fields marked with * are required.
          </p>

          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="name" className={labelClasses}>
                Full Name *
              </label>

              <input
                id="name"
                name="name"
                type="text"
                required
                autoComplete="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Enter your name"
                className={inputClasses}
              />
            </div>

            <div>
              <label htmlFor="phone" className={labelClasses}>
                Phone Number *
              </label>

              <input
                id="phone"
                name="phone"
                type="tel"
                required
                autoComplete="tel"
                value={formData.phone}
                onChange={handleChange}
                placeholder="e.g. 07XXXXXXXX"
                className={inputClasses}
              />
            </div>

            <div>
              <label htmlFor="location" className={labelClasses}>
                Project Location *
              </label>

              <input
                id="location"
                name="location"
                type="text"
                required
                autoComplete="address-level2"
                value={formData.location}
                onChange={handleChange}
                placeholder="e.g. Kisumu, Nairobi"
                className={inputClasses}
              />
            </div>

            <div>
              <label htmlFor="enquiryType" className={labelClasses}>
                Enquiry Type *
              </label>

              <select
                id="enquiryType"
                name="enquiryType"
                required
                value={formData.enquiryType}
                onChange={handleChange}
                className={inputClasses}
              >
                <option value="">Select enquiry type</option>

                {contactInfo.enquiryTypes.map((type) => (
                  <option key={type} value={type}>
                    {type}
                  </option>
                ))}
              </select>
            </div>

            <div className="sm:col-span-2">
              <label htmlFor="product" className={labelClasses}>
                Product of Interest
              </label>

              <select
                id="product"
                name="product"
                value={formData.product}
                onChange={handleChange}
                className={inputClasses}
              >
                <option value="">Select a product (optional)</option>

                {contactInfo.products.map((product) => (
                  <option key={product} value={product}>
                    {product}
                  </option>
                ))}
              </select>
            </div>

            <div className="sm:col-span-2">
              <label htmlFor="message" className={labelClasses}>
                Tell Us More
              </label>

              <textarea
                id="message"
                name="message"
                rows="4"
                value={formData.message}
                onChange={handleChange}
                placeholder="Describe your roofing requirements..."
                className={`${inputClasses} resize-y`}
              />
            </div>
          </div>

          <button
            type="submit"
            className="mt-6 w-full rounded-lg bg-brand-700 px-6 py-3.5 text-sm font-bold text-white transition hover:bg-brand-900"
          >
            Send Enquiry via WhatsApp →
          </button>

          <p className="mt-3 text-center text-xs leading-5 text-muted">
            Submitting opens WhatsApp with your enquiry details. You will
            need to send the message there to complete your enquiry.
          </p>
        </form>
      </div>
    </section>
  );
};

export default EnquiryForm;
