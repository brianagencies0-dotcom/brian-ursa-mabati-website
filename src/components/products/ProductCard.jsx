
import Button from "../common/Button";
import { whatsappLink } from "../../data/companyInfo";

const ProductCard = ({ product }) => {
  return (
    <article
      id={product.id}
      className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg"
    >
      {/* Product image */}
      <div className="flex h-56 items-center justify-center overflow-hidden bg-gradient-to-br from-green-100 to-gray-200">
        {product.image ? (
          <img
            src={product.image}
            alt={product.name}
            loading="lazy"
            className="h-full w-full object-cover"
          />
        ) : (
          <span className="text-sm font-semibold text-brand-900">
            Product image coming soon
          </span>
        )}
      </div>

      {/* Product details */}
      <div className="p-6">
        <h3 className="text-xl font-bold text-gray-900">
          {product.name}
        </h3>

        <p className="mt-3 text-sm leading-7 text-gray-600">
          {product.description}
        </p>

        {product.specifications.length > 0 && (
          <ul className="mt-4 space-y-2">
            {product.specifications.map((specification) => (
              <li
                key={specification}
                className="flex items-start gap-2 text-sm text-gray-600"
              >
                <span className="text-brand-700">✓</span>
                {specification}
              </li>
            ))}
          </ul>
        )}

        <div className="mt-6 flex items-center justify-between gap-3">
          {product.price !== null ? (
            <span className="font-bold text-brand-900">
              KSh {product.price.toLocaleString("en-KE")}
            </span>
          ) : (
            <span className="text-sm font-medium text-gray-500">
              Request a quotation
            </span>
          )}
        </div>

        <div className="mt-5">
          <Button
            href={whatsappLink}
            variant="whatsapp"
            block
            target="_blank"
            rel="noopener noreferrer"
          >
            Enquire About Product
          </Button>
        </div>
      </div>
    </article>
  );
};

export default ProductCard;
