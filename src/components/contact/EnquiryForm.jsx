
import { useState } from "react";
import { companyInfo, whatsappLink } from "../../data/companyInfo";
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
    "mt-2 w-full rounded-lg border border-gray-200 bg-white px-4 py-3 text-sm text-dark outline-none transition placeholder:text-gray-400 focus:border-brand-500 focus:ring-2 focus:ring-brand-100";

  const labelClasses = "text-sm font-semibold text-dark";

  return (
    <section id="enquiry-form" className="bg-page py-20">
      <div className="mx-auto grid max-w-7xl items-start gap-12 px-6 md:grid-cols-2 md:px-10">

        <div className="md:sticky md:top-28">
          <p className="text-sm font-bold uppercase tracking-widest text-brand-700">
            SEND AN ENQUIRY
          </p>

          <h2 className="mt-4 text-3xl font-extrabold text-dark md:text-4xl">
            Tell Us About Your Roofing Needs
          </h2>

          <p className="mt-5 leading-8 text-muted">
            Complete the form with your details and roofing requirements.
            Your enquiry will be prepared as a WhatsApp message for Brian.
          </p>

          <div className="mt-8 rounded-2xl bg-brand-900 p-7 text-white">
            <h3 className="text-xl font-bold">
              Prefer a direct conversation?
            </h3>

            <p className="mt-3 text-sm leading-7 text-green-50/80">
              You can also contact Brian directly through WhatsApp.
            </p>

            <a
              href={whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex rounded-lg bg-white px-6 py-3 font-semibold text-brand-900 transition hover:bg-brand-50"
            >
              Chat with Brian →
            </a>
          </div>
        </div>

        <form
          onSubmit={handleSubmit}
          className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm md:p-9"
        >
          <h3 className="text-2xl font-bold text-dark">
            Customer Enquiry Form
          </h3>

          <p className="mt-2 text-sm text-muted">
            Fields marked with * are required.
          </p>

          <div className="mt-8 grid gap-6 sm:grid-cols-2">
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
                rows="5"
                value={formData.message}
                onChange={handleChange}
                placeholder="Describe your roofing requirements..."
                className={`${inputClasses} resize-y`}
              />
            </div>
          </div>

          <button
            type="submit"
            className="mt-8 w-full rounded-lg bg-brand-700 px-6 py-4 font-bold text-white transition hover:bg-brand-900"
          >
            Send Enquiry via WhatsApp →
          </button>

          <p className="mt-4 text-center text-xs leading-6 text-muted">
            Submitting opens WhatsApp with your enquiry details. You will
            need to send the message there to complete your enquiry.
          </p>
        </form>
      </div>
    </section>
  );
};

export default EnquiryForm;
