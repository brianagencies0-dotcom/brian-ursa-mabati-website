
import { whatsappLink } from "../../data/companyInfo";

const ProductCard = ({ product, category }) => {
  const enquiryMessage = `Hello Brian, I am interested in ${product.name}. Please share more information and available options.`;

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl">
      {/* Product image */}
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-gradient-to-br from-brand-50 to-gray-100">
        {product.image ? (
          <img
            src={product.image}
            alt={product.name}
            loading="lazy"
            className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full flex-col items-center justify-center p-6 text-center">
            <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-white text-3xl shadow-sm">
              🏠
            </div>

            <p className="mt-4 text-sm font-semibold text-brand-900">
              {category?.name || "URSA Mabati"}
            </p>

            <p className="mt-1 text-xs text-muted">
              Product image coming soon
            </p>
          </div>
        )}

        <span className="absolute left-4 top-4 rounded-full bg-white/95 px-3 py-1.5 text-xs font-bold text-brand-900 shadow-sm">
          {category?.name || "Roofing"}
        </span>
      </div>

      {/* Product information */}
      <div className="flex flex-1 flex-col p-6">
        <h3 className="text-xl font-bold leading-snug text-gray-900">
          {product.name}
        </h3>

        <p className="mt-3 flex-1 text-sm leading-7 text-muted">
          {product.description}
        </p>

        {product.specifications?.length > 0 && (
          <ul className="mt-5 space-y-2 border-t border-gray-100 pt-4">
            {product.specifications.map((specification) => (
              <li
                key={specification}
                className="flex items-start gap-2 text-sm text-gray-600"
              >
                <span className="mt-1 text-brand-700">✓</span>
                {specification}
              </li>
            ))}
          </ul>
        )}

        <div className="mt-6 border-t border-gray-100 pt-5">
          {product.price ? (
            <p className="mb-4 text-lg font-extrabold text-brand-900">
              {product.price}
            </p>
          ) : (
            <p className="mb-4 text-sm font-medium text-gray-500">
              Contact us for pricing and availability.
            </p>
          )}

          <a
            href={`${whatsappLink}?text=${encodeURIComponent(enquiryMessage)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="flex w-full items-center justify-center rounded-lg bg-brand-700 px-5 py-3 font-semibold text-white transition hover:bg-brand-900"
          >
            Enquire About Product →
          </a>
        </div>
      </div>
    </article>
  );
};

export default ProductCard;
