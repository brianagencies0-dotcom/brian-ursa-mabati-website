
import { Link } from "react-router-dom";

import Container from "../common/Container";
import { navLinks, productLinks } from "../../data/navLinks";
import WhatsAppButton from "../common/WhatsAppButton";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-brand-900 text-white">
      <Container>
        {/* Main Footer */}
        <div className="grid gap-12 py-16 sm:grid-cols-2 lg:grid-cols-4">

          {/* Brand Information */}
          <div>
            <Link to="/" className="inline-block">
              <h2 className="text-2xl font-extrabold tracking-tight">
                BRIAN AGENCIES
              </h2>
            </Link>

            <p className="mt-4 max-w-xs text-sm leading-7 text-green-100/80">
              Your trusted contact for quality URSA Mabati roofing products.
              Get guidance, product information and assistance with your
              roofing requirements.
            </p>

           <WhatsAppButton
  className="mt-6 inline-flex items-center gap-2 rounded-lg bg-brand-500 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-green-600"
>
  Chat with Brian
  <span aria-hidden="true">&rarr;</span>
</WhatsAppButton>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-base font-bold">Quick Links</h3>

            <ul className="mt-5 space-y-3">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    to={link.href}
                    className="text-sm text-green-100/75 transition-colors hover:text-white"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Products */}
          <div>
            <h3 className="text-base font-bold">Our Products</h3>

            <ul className="mt-5 space-y-3">
              {productLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    to={link.href}
                    className="text-sm text-green-100/75 transition-colors hover:text-white"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Information */}
          <div>
            <h3 className="text-base font-bold">Contact Information</h3>

            <div className="mt-5 space-y-4 text-sm text-green-100/75">
              <div>
                <p className="font-semibold text-white">
                  Sales Representative
                </p>
                <p className="mt-1">Brian</p>
              </div>

              <div>
                <p className="font-semibold text-white">Location</p>
                <p className="mt-1">Kisumu, Kenya</p>
              </div>

              <div>
                <p className="font-semibold text-white">
                  Phone / WhatsApp
                </p>
            <WhatsAppButton className="mt-1 inline-block transition-colors hover:text-white">
  Chat with Brian
</WhatsAppButton>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom Footer */}
        <div className="flex flex-col gap-4 border-t border-white/15 py-6 text-center sm:flex-row sm:items-center sm:justify-between sm:text-left">
          <p className="text-xs text-green-100/60">
            &copy; {currentYear} Brian Agencies. All rights reserved.
          </p>

          <p className="text-xs text-green-100/60">
            Independent URSA Mabati Sales Representative
          </p>
        </div>
      </Container>
    </footer>
  );
};

export default Footer;
