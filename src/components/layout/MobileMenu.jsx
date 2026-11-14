
import { Link, NavLink } from "react-router-dom";
import { navLinks } from "../../data/navLinks";

const MobileMenu = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 lg:hidden">
      {/* Background overlay */}
      <button
        type="button"
        aria-label="Close navigation menu"
        onClick={onClose}
        className="absolute inset-0 h-full w-full bg-black/50"
      />

      {/* Mobile menu panel */}
      <div
        id="mobile-navigation"
        role="dialog"
        aria-modal="true"
        aria-label="Mobile navigation"
        className="absolute right-0 top-0 flex h-full w-[85%] max-w-sm flex-col bg-white shadow-xl"
      >
        {/* Menu header */}
        <div className="flex items-center justify-between border-b border-gray-100 px-6 py-5">
          <div>
            <Link to="/" onClick={onClose}>
              <p className="text-lg font-extrabold tracking-tight text-brand-900">
                BRIAN AGENCIES
              </p>
            </Link>

            <p className="text-xs text-muted">
              Roofing solutions across Kenya
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close menu"
            className="flex h-10 w-10 items-center justify-center rounded-lg text-2xl text-gray-600 transition-colors hover:bg-gray-100 hover:text-brand-900"
          >
            &times;
          </button>
        </div>

        {/* Navigation links */}
        <nav className="flex-1 px-6 py-8">
          <ul className="space-y-2">
            {navLinks.map((link) => (
              <li key={link.href}>
                <NavLink
                  to={link.href}
                  end={link.href === "/"}
                  onClick={onClose}
                  className={({ isActive }) =>
                    `block rounded-lg px-4 py-3 text-base font-semibold transition-colors ${
                      isActive
                        ? "bg-brand-50 text-brand-700"
                        : "text-gray-700 hover:bg-brand-50 hover:text-brand-900"
                    }`
                  }
                >
                  {link.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        {/* Contact section */}
        <div className="border-t border-gray-100 p-6">
          <Link
            to="/contact"
            onClick={onClose}
            className="flex min-h-12 w-full items-center justify-center rounded-lg bg-brand-900 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-brand-700"
          >
            Get a Quotation
          </Link>

          <p className="mt-4 text-center text-xs text-muted">
            Quality roofing solutions. Reliable service.
          </p>
        </div>
      </div>
    </div>
  );
};

export default MobileMenu;
