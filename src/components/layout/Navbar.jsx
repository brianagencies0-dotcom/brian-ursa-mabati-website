
import { useState } from "react";
import { Link, NavLink } from "react-router-dom";

import Container from "../common/Container";
import Button from "../common/Button";
import MobileMenu from "./MobileMenu";
import { navLinks } from "../../data/navLinks";
import WhatsAppButton from "../common/WhatsAppButton";

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const handleMenuToggle = () => {
    setIsMenuOpen((previousState) => !previousState);
  };

  const handleMenuClose = () => {
    setIsMenuOpen(false);
  };

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-gray-100 bg-white/95 backdrop-blur-md">
        <Container>
          <div className="flex h-20 items-center justify-between">

            {/* Brand */}
            <Link to="/" className="flex flex-col">
              <span className="text-xl font-extrabold tracking-tight text-brand-900 sm:text-2xl">
                BRIAN AGENCIES
              </span>

              <span className="text-[10px] font-medium uppercase tracking-[0.18em] text-muted">
                Roofing Solutions Across Kenya
              </span>
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden items-center gap-7 lg:flex">
              {navLinks.map((link) => (
                <NavLink
                  key={link.href}
                  to={link.href}
                  end={link.href === "/"}
                  className={({ isActive }) =>
                    `text-sm font-semibold transition-colors ${
                      isActive
                        ? "text-brand-700"
                        : "text-gray-600 hover:text-brand-700"
                    }`
                  }
                >
                  {link.label}
                </NavLink>
              ))}
            </nav>

            {/* Desktop Contact Button */}
           <div className="hidden lg:block">
  <WhatsAppButton className="inline-flex min-h-12 items-center justify-center rounded-lg bg-brand-500 px-6 py-3 text-sm font-semibold text-white transition-colors duration-200 hover:bg-brand-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2">
    Contact Brian
  </WhatsAppButton>
</div>
            {/* Mobile Hamburger Button */}
            <button
              type="button"
              onClick={handleMenuToggle}
              aria-label={isMenuOpen ? "Close menu" : "Open menu"}
              aria-expanded={isMenuOpen}
              aria-controls="mobile-navigation"
              className="flex h-11 w-11 items-center justify-center rounded-lg border border-gray-200 text-brand-900 transition-colors hover:bg-brand-50 lg:hidden"
            >
              {isMenuOpen ? (
                <span className="text-2xl">&times;</span>
              ) : (
                <span className="text-2xl">&#9776;</span>
              )}
            </button>

          </div>
        </Container>
      </header>

      {/* Mobile Navigation */}
      <MobileMenu
        isOpen={isMenuOpen}
        onClose={handleMenuClose}
      />
    </>
  );
};

export default Navbar;
